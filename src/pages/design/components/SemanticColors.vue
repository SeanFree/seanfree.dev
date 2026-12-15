<script setup lang="ts">
import ConsoleLabel from '@/components/ui/ConsoleLabel/ConsoleLabel.vue'
import RoleCard from './RoleCard.vue'
</script>

<script setup lang="ts"></script>

<template>
  <section>
    <ConsoleLabel
      class="mb-4"
      as="h4"
      index="00"
      :divider="false"
      variant="comment"
    >
      ROLES
    </ConsoleLabel>

    <RoleCard name="primary" />
    <RoleCard name="secondary" />
    <RoleCard name="neutral" />
    <RoleCard name="info" />
    <RoleCard name="danger" />
    <RoleCard name="warning" />
    <RoleCard name="success" />
  </section>
</template>
