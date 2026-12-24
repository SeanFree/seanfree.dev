<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

import RoleCard from './RoleCard.vue'
</script>

<script setup lang="ts"></script>

<template>
  <section>
    <SectionHeader as="h2" class="col-span-full mb-4" text="color::ROLES" />

    <div class="grid grid-cols-12 grid-rows-2 gap-2 lg:gap-4">
      <RoleCard
        class="col-span-12 md:col-span-6 lg:col-span-4"
        role-name="primary"
      />
      <RoleCard
        class="col-span-12 md:col-span-6 lg:col-span-4"
        role-name="secondary"
      />
      <RoleCard
        class="col-span-12 md:col-span-6 lg:col-span-4"
        role-name="neutral"
      />
      <RoleCard
        class="col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3"
        role-name="danger"
      />
      <RoleCard
        class="col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3"
        role-name="warning"
      />
      <RoleCard
        class="col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3"
        role-name="success"
      />
      <RoleCard
        class="col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3"
        role-name="info"
      />
    </div>
  </section>
</template>
