<template>
<h1>prueba</h1>
</template>
<script>
export default {
  name: 'Meeting',
  data() {
    return {
      url: null,
      userType: null,
      userName: null,
      roomId: null,
      roomIdInput: null,
      location: null,
    };
  },
  mounted() {
    this.validateMeetingUrl();
  },
  methods: {
    handleNextClick() {
      this.userName = document.getElementById('username').value ?? undefined;

      this.userType = this.url.searchParams.get('user-type') ? this.url.searchParams.get('user-type') : 'host';
      this.roomId = this.url.searchParams.get('roomId') ? this.url.searchParams.get('roomId') : this.generateUniqueId();

      this.url.searchParams.set('roomId', this.roomId);
      this.url.searchParams.set('user-type', this.userType);

      this.location.href = `${`${this.location.protocol}//${this.location.host}`}/invite.html?roomId=${this.roomId}&user-type=${this.userType}&user-name=${this.userName}`;
    },
    handleJoinClick() {
      if (this.userName) {
        this.location.href = `${`${this.location.protocol}//${this.location.host}`}/ready.html?roomId=${this.roomId}&user-type=${this.userType}&user-name=${this.userName}`;
      } else {
        this.location.href = `${`${this.location.protocol}//${this.location.host}`}/ready.html?roomId=${this.roomId}&user-type=${this.userType}`;
      }
    },
    handleInviteUrlButtonClick() {
      const roomIdInput = document.getElementById('room-id');

      if (!roomIdInput) return;
      navigator.clipboard.writeText(roomIdInput.value);
      const checkboxState = document.getElementById('check-copy').checked;
      if (checkboxState) {
        document.getElementById('check-copy').checked = false;
        return;
      }

      document.getElementById('check-copy').checked = true;
      setTimeout(() => {
        document.getElementById('check-copy').checked = false;
      }, 3000);
    },
    validateMeetingUrl() {
      const roomIdInput = document.getElementById('room-id');
      const url = new URL(document.URL);

      if (url.searchParams.get('user-type') === 'guest' && this.location.href.includes('ready.html')) return;

      if (url.searchParams.get('user-type') === 'guest' && !this.location.href.includes('guest.html')) {
        this.location.href = `${`${this.location.protocol}//${this.location.host}`}/guest.html?roomId=${this.roomId}&user-type=${this.userType}`;
      }

      if (roomIdInput) {
        roomIdInput.value = `${`${this.location.protocol}//${this.location.host}`}/guest.html?roomId=${this.roomId}&user-type=guest`;
      }

      // eslint-disable-next-line no-useless-return
      if (url.searchParams.get('roomId') && url.searchParams.get('user-type')) return;
    },
    generateUniqueId() {
      let text = '';
      const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

      for (let i = 0; i < 6; i += 1) {
        text += possible.charAt(Math.floor(Math.random() * possible.length));
      }
      return text;
    },
  },

};

</script>

<style scoped lang="scss">

</style>
