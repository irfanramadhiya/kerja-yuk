<!-- HomeView.vue -->
<template>
    <v-container width="400px">
        <!-- Header -->
        <v-row class="d-flex justify-space-between align-center mb-4">
            <h2 style="color: orangered;">KerjaYuk!</h2>
            <v-icon @click="$router.push({ name: 'notifications' })">mdi-bell-outline</v-icon>
        </v-row>

        <div style="text-align: left;" class="mb-4">Hi, Good Morning!</div>

        <!-- Profile Card -->
        <v-card color="red lighten-1" class="pa-8 mb-4 white--text rounded-xl">
            <v-row>
                <v-avatar size="64" class="mr-3">
                    <img src="https://i.pravatar.cc/100" alt="profile" />
                </v-avatar>
                <v-col>
                    <v-row justify="space-between" class="text-body2">
                        <p style="font-size: 16px; font-weight: bold;">Tabay</p>
                        <p style="font-size: 12px;">Member Since</p>
                    </v-row>
                    <v-row justify="space-between" class="text-body2">
                        <p style="font-size: 12px;">UI/UX Designer</p>
                        <p style="font-size: 16px; font-weight: bold;">01 Juni 2021</p>
                    </v-row>
                </v-col>
            </v-row>

            <v-row justify="space-between" class="text-body2 mt-4">
                <div>
                    <p style="font-size: 12px; text-align: left;">Location</p>
                    <p style="font-size: 16px; font-weight: bold; text-align: left;">Kantor Sahid</p>
                </div>
                <p style="font-size: 12px; text-align: left;">ICO</p>
            </v-row>
        </v-card>

        <div style="text-align: left; font-size: 16px; font-weight: bold;" class="mb-4">Today's activity</div>

        <!-- Today's Activity -->
        <v-row class="text-center mb-4">
            <v-col>
                <v-icon color="red">mdi-clock-outline</v-icon>
                <p style="font-size: 16px; font-weight: bold;">08:30</p>
                <p style="font-size: 12px;">Check In</p>
            </v-col>
            <v-col>
                <v-icon color="red">mdi-hours-12</v-icon>
                <p style="font-size: 16px; font-weight: bold; color: red;">03:00:00</p>
                <p style="font-size: 12px;">Working Hours</p>
            </v-col>
            <v-col>
                <v-icon color="red">mdi-clock-time-six-outline</v-icon>
                <p style="font-size: 16px; font-weight: bold;">--:--</p>
                <p style="font-size: 12px;">Check Out</p>
            </v-col>
        </v-row>

        <div style="text-align: left; font-size: 16px; font-weight: bold;" class="mb-4">PCS News</div>

        <!-- PCS News -->
        <v-carousel :show-arrows="false" hide-delimiter-background height="250">
            <v-carousel-item v-for="article in news">
                <v-card class="pa-8 mb-4 white--text rounded-xl">
                    <v-row justify="space-between" class="mb-4">
                        <v-row>
                            <v-avatar size="32" class="mr-3">
                                <img :src="article.img" alt="profile" />
                            </v-avatar>
                            <p style="font-size: 16px; font-weight: bold; color: red;">{{ article.name }}</p>
                        </v-row>
                        <div>
                            <p style="font-size: 12px; text-align: right;">{{ article.day }}</p>
                            <p style="font-size: 12px; text-align: right;">{{ article.date }}</p>
                        </div>
                    </v-row>
                    <p style="font-size: 12px; text-align: left;">Kalimat 1 - Lorem ipsum dolor sit amet</p>
                    <p style="font-size: 12px; text-align: left;">Kalimat 2 - Lorem ipsum dolor sit amet</p>
                    <p style="font-size: 12px; text-align: left;">Kalimat 3 - Lorem ipsum dolor sit amet</p>
                    <p style="font-size: 12px; text-align: left;">Kalimat 4 - Lorem ipsum dolor sit amet</p>
                </v-card>
            </v-carousel-item>
        </v-carousel>

        <div style="text-align: left; font-size: 16px; font-weight: bold;" class="mb-4">Online</div>

        <!-- Online Avatars -->

        <v-card class="pa-8 mb-4 white--text rounded-xl">
            <v-row>
                <v-col v-for="(person, i) in people" :key="i">
                    <v-avatar size="40">
                        <img :src="person.img" />
                    </v-avatar>
                    <p style="font-size: 12px; text-align: center; font-weight: bold;">{{ person.name }}</p>
                    <p style="font-size: 12px; text-align: center;">{{ person.location }}</p>
                </v-col>
            </v-row>
        </v-card>

        <!-- Bottom Nav -->
        <v-bottom-navigation grow>
            <v-btn><v-icon color="red">mdi-home</v-icon><span style="color: red;">Home</span></v-btn>
            <v-btn><v-icon>mdi-calendar-check</v-icon><span>Attendance</span></v-btn>
            <v-btn><v-icon>mdi-logout</v-icon><span>Check Out</span></v-btn>
            <v-btn><v-icon>mdi-list-box-outline</v-icon><span>Form</span></v-btn>
            <v-btn><v-icon>mdi-cog</v-icon><span>Setting</span></v-btn>
        </v-bottom-navigation>
    </v-container>
</template>

<script setup>
const people = [
    { img: "https://i.pravatar.cc/60?img=1", name: "Alice", location: "Sahid" },
    { img: "https://i.pravatar.cc/60?img=2", name: "Bob", location: "BSD" },
    { img: "https://i.pravatar.cc/60?img=3", name: "Charlie", location: "Sahid" },
    { img: "https://i.pravatar.cc/60?img=4", name: "Diana", location: "BSD" },
    { img: "https://i.pravatar.cc/60?img=5", name: "Evan", location: "Sahid" }
]

const news = [
    {
        img: "https://i.pravatar.cc/60?img=1",
        name: "Ana Riswati",
        day: "Senin",
        date: "30 Mei 2022"
    },
    {
        img: "https://i.pravatar.cc/60?img=2",
        name: "Budi Santoso",
        day: "Selasa",
        date: "31 Mei 2022"
    },
    {
        img: "https://i.pravatar.cc/60?img=3",
        name: "Citra Lestari",
        day: "Rabu",
        date: "1 Juni 2022"
    }
]


</script>
