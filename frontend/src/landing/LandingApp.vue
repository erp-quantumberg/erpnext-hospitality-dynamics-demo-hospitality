<script setup>
import CtaBand from '../components/landing/CtaBand.vue'
import FeaturesSection from '../components/landing/FeaturesSection.vue'
import GallerySection from '../components/landing/GallerySection.vue'
import HeroSection from '../components/landing/HeroSection.vue'
import SiteFooter from '../components/landing/SiteFooter.vue'
import SiteHeader from '../components/landing/SiteHeader.vue'

const boot = {
  contact_url: 'https://www.quantumberg.com/Contact',
  hero_file_name: 'hero-dashboard.png',
  hero_file_exists: true,
  hero_width: 1600,
  hero_height: 1000,
  hero_asset_version: '0',
  bot_asset_version: '1',
  bot_still_asset_version: '1',
  bubble_asset_version: '0',
}

const tiles = [
  {
    name: 'tape-chart',
    title: 'Tape chart',
    description: 'Plan room availability and property movement.',
    file_name: 'tape-chart.png',
    file_exists: true,
    width: 1600,
    height: 1000,
    asset_version: '0',
    staff_route: '/qdynamics-hospitality/calendar',
    guest_route: null,
  },
  {
    name: 'direct-booking',
    title: 'Direct booking',
    description: 'Explore the direct reservation journey.',
    file_name: 'direct-booking.png',
    file_exists: true,
    width: 1600,
    height: 1000,
    asset_version: '0',
    staff_route: null,
    guest_route: '/kamra/book',
  },
  {
    name: 'reservation-360',
    title: 'Reservation 360',
    description: 'View reservation details and the guest stay.',
    file_name: 'reservation-360.png',
    file_exists: true,
    width: 1600,
    height: 1000,
    asset_version: '0',
    staff_route: '/qdynamics-hospitality/reservations',
    guest_route: null,
  },
  {
    name: 'gst-invoice',
    title: 'GST invoice',
    description: 'Review folios and tax-ready billing.',
    file_name: 'gst-invoice.png',
    file_exists: true,
    width: 1600,
    height: 1000,
    asset_version: '0',
    staff_route: '/qdynamics-hospitality/billing',
    guest_route: null,
  },
  {
    name: 'reports',
    title: 'Reports',
    description: 'Inspect operational and revenue reporting.',
    file_name: 'reports.png',
    file_exists: true,
    width: 1600,
    height: 1000,
    asset_version: '0',
    staff_route: '/qdynamics-hospitality/reports',
    guest_route: null,
  },
  {
    name: 'guest-journey',
    title: 'Guest journey',
    description: 'Follow guests from booking through stay.',
    file_name: 'guest-journey.png',
    file_exists: true,
    width: 1600,
    height: 1000,
    asset_version: '0',
    staff_route: '/qdynamics-hospitality/guests',
    guest_route: null,
  },
  {
    name: 'restaurant-pos',
    title: 'Restaurant POS',
    description: 'Handle outlets, orders and service bills.',
    file_name: 'restaurant-pos.png',
    file_exists: true,
    width: 1600,
    height: 1000,
    asset_version: '0',
    staff_route: '/qdynamics-hospitality/pos',
    guest_route: null,
  },
  {
    name: 'housekeeping-laundry',
    title: 'Housekeeping and laundry',
    description: 'Coordinate rooms and laundry workflows.',
    file_name: 'housekeeping-laundry.png',
    file_exists: true,
    width: 1600,
    height: 1000,
    asset_version: '0',
    staff_route: '/qdynamics-hospitality/housekeeping-board',
    guest_route: null,
  },
  {
    name: 'laundry-console',
    title: 'Laundry console',
    description: 'Track laundry work through the operations console.',
    file_name: 'laundry-console.png',
    file_exists: true,
    width: 1600,
    height: 1000,
    asset_version: '0',
    staff_route: '/qdynamics-hospitality/laundry',
    guest_route: null,
  },
  {
    name: 'self-checkin',
    title: 'Self check-in',
    description: 'Review the pre-arrival check-in experience.',
    file_name: 'self-checkin.png',
    file_exists: true,
    width: 1600,
    height: 1000,
    asset_version: '0',
    staff_route: null,
    guest_route: '/kamra/checkin',
  },
]
</script>

<template>
  <a
    class="skip-link absolute top-[-80px] left-4 z-[100] rounded-[10px] bg-white px-[18px] py-3 font-bold text-q-purple no-underline shadow-[0_12px_30px_rgba(48,16,68,0.2)] focus:top-3"
    href="#main-content"
  >Skip to content</a>
  <SiteHeader />
  <main id="main-content">
    <HeroSection :boot="boot" />
    <FeaturesSection />
    <GallerySection :tiles="tiles" />
    <CtaBand />
  </main>
  <SiteFooter />
</template>
