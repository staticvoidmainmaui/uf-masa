import type { Event } from '../types/event';
import type { BoardMember } from '../types/board';
import eventsData from '../content/events.json';
import boardData from '../content/board.json';
import { isUpcoming } from './dates';

export function getAllEvents(): Event[] {
  return (eventsData as Event[]).sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
}

export function getUpcomingEvents(): Event[] {
  return getAllEvents().filter((e) => isUpcoming(e.date));
}

export function getFeaturedEvents(count: number = 3): Event[] {
  return getUpcomingEvents().slice(0, count);
}

export function getEventBySlug(slug: string): Event | undefined {
  return getAllEvents().find((e) => e.slug === slug);
}

export function getBoardMembers(): BoardMember[] {
  return boardData as BoardMember[];
}
