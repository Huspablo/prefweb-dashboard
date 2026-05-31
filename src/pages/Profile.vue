<template>
  <div class="row">
    <div class="col-md-8">
      <edit-profile-form :model="model">
      </edit-profile-form>
    </div>
    <div class="col-md-4">
      <user-card :user="user"></user-card>
    </div>
  </div>
</template>
<script>
  import EditProfileForm from './Profile/EditProfileForm.vue';
  import UserCard from './Profile/UserCard.vue';
  export default {
    components: {
      EditProfileForm,
      UserCard
    },
    data() {
      return {
        model: {
          company: 'Preference S.L.',
          email: 'psegarra@preference.es',
          username: 'psegarra',
          firstName: 'Pablo',
          lastName: 'Segarra',
          address: 'Calle Ciutat de Carlet nº 3',
          city: 'Valencia',
          country: 'Spain',
          about: 'Front end developer focus in appealing and usable interfaces'
        },
        user: {
          fullName: 'Pablo Segarra',
          title: 'Cloud Developer',
          description: `Design and Tecnology! What a passionate World!`,
        }
      }
    }
  }
</script>
<style>
</style>
