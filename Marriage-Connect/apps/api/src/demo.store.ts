import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';

type Interest = { id: string; from: string; to: string; status: 'PENDING'|'ACCEPTED'|'REJECTED' };
@Injectable()
export class DemoStore {
  profiles = [
    { id: 'member-101', displayName: 'Aarav', age: 29, city: 'Lucknow', state: 'Uttar Pradesh', education: 'MBA', occupation: 'Business Analyst', about: 'Family-oriented and career-focused.' },
    { id: 'member-102', displayName: 'Ananya', age: 27, city: 'Jaipur', state: 'Rajasthan', education: 'M.Com', occupation: 'Finance Professional', about: 'Enjoys learning, travel and family time.' },
    { id: 'member-103', displayName: 'Rohan', age: 30, city: 'Pune', state: 'Maharashtra', education: 'B.Tech', occupation: 'Software Engineer', about: 'Values kindness, honesty and mutual respect.' }
  ];
  interests: Interest[] = [];
  listProfiles(excludeId?: string) { return this.profiles.filter(p => p.id !== excludeId); }
  sendInterest(from: string, to: string) {
    if (from === to) throw new BadRequestException('You cannot send interest to yourself.');
    if (!this.profiles.some(p => p.id === to)) throw new NotFoundException('Profile not found');
    const old = this.interests.find(i => i.from === from && i.to === to);
    if (old) return old;
    const item = { id: `int-${Date.now()}`, from, to, status: 'PENDING' as const };
    this.interests.push(item);
    return item;
  }
  accept(id: string, currentUserId: string) {
    const item = this.interests.find(i => i.id === id && i.to === currentUserId);
    if (!item) throw new NotFoundException('Incoming interest not found');
    item.status = 'ACCEPTED';
    return { interest: item, mutualInterest: true, chatUnlocked: true,
      conversationId: `conversation-${item.id}` };
  }
  incoming(userId: string) { return this.interests.filter(i => i.to === userId); }
}
