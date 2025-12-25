/**
 * Viadorer API Server
 * 
 * Základní CRUD operace pro:
 * - Místa (Places)
 * - Kurátory (Curators)
 * - Itineráře (Itineraries)
 * - Waitlist
 */

import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// ============================================
// HEALTH CHECK
// ============================================

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ============================================
// WAITLIST
// ============================================

app.post('/api/waitlist', async (req, res) => {
  try {
    const { email, tempo, foodStyle, budget, preferredCities } = req.body;
    
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }
    
    const entry = await prisma.waitlistEntry.upsert({
      where: { email },
      update: { tempo, foodStyle, budget, preferredCities },
      create: { email, tempo, foodStyle, budget, preferredCities },
    });
    
    res.json({ success: true, id: entry.id });
  } catch (error) {
    console.error('Waitlist error:', error);
    res.status(500).json({ error: 'Failed to add to waitlist' });
  }
});

// ============================================
// CURATORS
// ============================================

// List all curators
app.get('/api/curators', async (req, res) => {
  try {
    const curators = await prisma.curator.findMany({
      where: { isActive: true },
      include: {
        city: true,
        _count: { select: { places: true, itineraries: true } },
      },
      orderBy: { placesCount: 'desc' },
    });
    res.json(curators);
  } catch (error) {
    console.error('Curators error:', error);
    res.status(500).json({ error: 'Failed to fetch curators' });
  }
});

// Get single curator
app.get('/api/curators/:slug', async (req, res) => {
  try {
    const curator = await prisma.curator.findUnique({
      where: { slug: req.params.slug },
      include: {
        city: true,
        places: {
          where: { isActive: true },
          include: { vibeTags: true },
        },
        itineraries: {
          where: { isPublic: true },
        },
      },
    });
    
    if (!curator) {
      return res.status(404).json({ error: 'Curator not found' });
    }
    
    res.json(curator);
  } catch (error) {
    console.error('Curator error:', error);
    res.status(500).json({ error: 'Failed to fetch curator' });
  }
});

// Create curator (admin only - add auth later)
app.post('/api/curators', async (req, res) => {
  try {
    const { name, slug, bio, avatarUrl, cityId } = req.body;
    
    const curator = await prisma.curator.create({
      data: { name, slug, bio, avatarUrl, cityId },
    });
    
    res.json(curator);
  } catch (error) {
    console.error('Create curator error:', error);
    res.status(500).json({ error: 'Failed to create curator' });
  }
});

// ============================================
// PLACES
// ============================================

// List places (with filters)
app.get('/api/places', async (req, res) => {
  try {
    const { cityId, category, curatorId, tags, limit = 30 } = req.query;
    
    const where = {
      isActive: true,
      status: 'VERIFIED',
      ...(cityId && { cityId }),
      ...(category && { category }),
      ...(curatorId && { curatorId }),
      ...(tags && {
        vibeTags: {
          some: { slug: { in: tags.split(',') } },
        },
      }),
    };
    
    const places = await prisma.place.findMany({
      where,
      include: {
        city: true,
        curator: true,
        vibeTags: true,
      },
      orderBy: { overallScore: 'desc' },
      take: parseInt(limit),
    });
    
    res.json(places);
  } catch (error) {
    console.error('Places error:', error);
    res.status(500).json({ error: 'Failed to fetch places' });
  }
});

// Get single place
app.get('/api/places/:slug', async (req, res) => {
  try {
    const place = await prisma.place.findUnique({
      where: { slug: req.params.slug },
      include: {
        city: true,
        curator: true,
        vibeTags: true,
        combinesWith: {
          include: { placeB: true },
        },
        itineraryStops: {
          include: { itinerary: true },
        },
      },
    });
    
    if (!place) {
      return res.status(404).json({ error: 'Place not found' });
    }
    
    res.json(place);
  } catch (error) {
    console.error('Place error:', error);
    res.status(500).json({ error: 'Failed to fetch place' });
  }
});

// Create place (curator only)
app.post('/api/places', async (req, res) => {
  try {
    const {
      googlePlaceId,
      slug,
      cityId,
      neighborhood,
      category,
      priceLevel,
      curatorId,
      whyItsHere,
      bestFor,
      notFor,
      truthNote,
      bestTime,
      avoidTime,
      seasonalNote,
      vibeTagIds,
      scoreMatch,
      scoreVibe,
      scoreValue,
      scoreReliability,
    } = req.body;
    
    // Calculate overall score
    const overallScore = 
      (scoreMatch * 0.3) + 
      (scoreVibe * 0.3) + 
      (scoreValue * 0.25) + 
      (scoreReliability * 0.15);
    
    const place = await prisma.place.create({
      data: {
        googlePlaceId,
        slug,
        cityId,
        neighborhood,
        category,
        priceLevel,
        curatorId,
        whyItsHere,
        bestFor,
        notFor,
        truthNote,
        bestTime,
        avoidTime,
        seasonalNote,
        scoreMatch,
        scoreVibe,
        scoreValue,
        scoreReliability,
        overallScore,
        vibeTags: {
          connect: vibeTagIds?.map(id => ({ id })) || [],
        },
      },
      include: {
        vibeTags: true,
        curator: true,
        city: true,
      },
    });
    
    // Update curator's place count
    await prisma.curator.update({
      where: { id: curatorId },
      data: { placesCount: { increment: 1 } },
    });
    
    res.json(place);
  } catch (error) {
    console.error('Create place error:', error);
    res.status(500).json({ error: 'Failed to create place' });
  }
});

// Update place
app.put('/api/places/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Recalculate overall score if scores changed
    if (updateData.scoreMatch || updateData.scoreVibe || updateData.scoreValue || updateData.scoreReliability) {
      const current = await prisma.place.findUnique({ where: { id } });
      const scores = {
        match: updateData.scoreMatch ?? current.scoreMatch,
        vibe: updateData.scoreVibe ?? current.scoreVibe,
        value: updateData.scoreValue ?? current.scoreValue,
        reliability: updateData.scoreReliability ?? current.scoreReliability,
      };
      updateData.overallScore = 
        (scores.match * 0.3) + 
        (scores.vibe * 0.3) + 
        (scores.value * 0.25) + 
        (scores.reliability * 0.15);
    }
    
    // Handle vibe tags separately
    if (updateData.vibeTagIds) {
      updateData.vibeTags = {
        set: updateData.vibeTagIds.map(id => ({ id })),
      };
      delete updateData.vibeTagIds;
    }
    
    const place = await prisma.place.update({
      where: { id },
      data: updateData,
      include: {
        vibeTags: true,
        curator: true,
        city: true,
      },
    });
    
    res.json(place);
  } catch (error) {
    console.error('Update place error:', error);
    res.status(500).json({ error: 'Failed to update place' });
  }
});

// Delete place (soft delete)
app.delete('/api/places/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const place = await prisma.place.update({
      where: { id },
      data: { isActive: false, status: 'SUSPENDED' },
    });
    
    res.json({ success: true, id: place.id });
  } catch (error) {
    console.error('Delete place error:', error);
    res.status(500).json({ error: 'Failed to delete place' });
  }
});

// ============================================
// CITIES
// ============================================

app.get('/api/cities', async (req, res) => {
  try {
    const cities = await prisma.city.findMany({
      where: { isActive: true },
      include: {
        region: true,
        _count: { select: { places: true } },
      },
      orderBy: { name: 'asc' },
    });
    res.json(cities);
  } catch (error) {
    console.error('Cities error:', error);
    res.status(500).json({ error: 'Failed to fetch cities' });
  }
});

// ============================================
// VIBE TAGS
// ============================================

app.get('/api/vibe-tags', async (req, res) => {
  try {
    const tags = await prisma.vibeTag.findMany({
      orderBy: { category: 'asc' },
    });
    res.json(tags);
  } catch (error) {
    console.error('Vibe tags error:', error);
    res.status(500).json({ error: 'Failed to fetch vibe tags' });
  }
});

// ============================================
// ITINERARIES
// ============================================

app.get('/api/itineraries', async (req, res) => {
  try {
    const { cityId, type, curatorId } = req.query;
    
    const itineraries = await prisma.itinerary.findMany({
      where: {
        isPublic: true,
        ...(cityId && { cityId }),
        ...(type && { type }),
        ...(curatorId && { curatorId }),
      },
      include: {
        city: true,
        curator: true,
        vibeTags: true,
        stops: {
          include: { place: true },
          orderBy: { order: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    
    res.json(itineraries);
  } catch (error) {
    console.error('Itineraries error:', error);
    res.status(500).json({ error: 'Failed to fetch itineraries' });
  }
});

// ============================================
// YOUR 30 - Personalized recommendations
// ============================================

app.post('/api/your-30', async (req, res) => {
  try {
    const { cityId, tempo, foodStyle, budget, excludeTags } = req.body;
    
    if (!cityId) {
      return res.status(400).json({ error: 'cityId is required' });
    }
    
    // Build filter based on vibe pas
    const where = {
      cityId,
      isActive: true,
      status: 'VERIFIED',
      priceLevel: budget || undefined,
    };
    
    // Exclude certain tags if specified
    if (excludeTags?.length) {
      where.vibeTags = {
        none: { slug: { in: excludeTags } },
      };
    }
    
    const places = await prisma.place.findMany({
      where,
      include: {
        vibeTags: true,
        curator: true,
      },
      orderBy: { overallScore: 'desc' },
      take: 30,
    });
    
    // Group by category for balanced selection
    const grouped = {
      accommodation: places.filter(p => p.category.startsWith('ACCOMMODATION_')).slice(0, 12),
      gastro: places.filter(p => p.category.startsWith('GASTRO_')).slice(0, 12),
      experience: places.filter(p => p.category.startsWith('EXPERIENCE_')).slice(0, 6),
    };
    
    res.json({
      places: [...grouped.accommodation, ...grouped.gastro, ...grouped.experience],
      counts: {
        accommodation: grouped.accommodation.length,
        gastro: grouped.gastro.length,
        experience: grouped.experience.length,
      },
    });
  } catch (error) {
    console.error('Your 30 error:', error);
    res.status(500).json({ error: 'Failed to generate Your 30' });
  }
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
  console.log(`🚀 Viadorer API running on http://localhost:${PORT}`);
});
