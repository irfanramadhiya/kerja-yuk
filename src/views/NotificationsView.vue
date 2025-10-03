<template>
  <v-container width="400px">
    <!-- Header -->
    <v-row class="align-center mb-4">
      <v-icon @click="$router.back()" style="cursor: pointer;">mdi-arrow-left</v-icon>
      <h3 class="ml-3" style="color: red;">Notification</h3>
    </v-row>

    <!-- Notifications -->
    <v-card v-for="(notif, i) in notifications" :key="i" class="mb-3 pa-3" variant="outlined">
      <v-row align="center" no-gutters>
        <!-- Icon -->
        <v-col cols="2" class="d-flex justify-center">
          <v-icon size="32" color="red">{{ notif.icon }}</v-icon>
        </v-col>

        <!-- Content -->
        <v-col cols="8">
          <h4 class="mb-1" style="text-align: left;">{{ notif.title }}</h4>
          <div style="text-align: left;">{{ notif.message }}</div>
        </v-col>

        <!-- Date -->
        <v-col cols="2" class="text-right">
          <small class="text-grey">{{ notif.date }}</small>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script setup>
const notifications = [
  {
    title: "Reimbursement",
    message: 'Your submission "Lorem ipsum" has been paid, please check.',
    date: "Today",
    icon: "mdi-cash"
  },
  {
    title: "Sickness",
    message: "Your submission has been approved by Superior.",
    date: "2022-10-05",
    icon: "mdi-hospital-box"
  },
  {
    title: "Overtime",
    message: "Your submission is being reviewed by Superior.",
    date: "2022-10-05",
    icon: "mdi-clock"
  }
]
</script>
