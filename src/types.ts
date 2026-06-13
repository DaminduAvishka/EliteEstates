/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  neighborhood: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  type: string;
  badge?: string;
  isFeatured?: boolean;
}

export interface BookingDetails {
  id: string;
  date: string;
  timeSlot: string;
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

export interface InquiryDetails {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  interest: string;
  message: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  stars: number;
  avatar: string;
}

export interface TeamMember {
  name: string;
  role: string;
  description: string;
  avatar: string;
}
