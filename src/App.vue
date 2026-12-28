<template>
  <div id="app">
    <header class="lab-header">
      <h1>Thorp IT Lab Journal</h1>
      <p>Quick lab notes, troubleshooting logs, and technical references</p>
      <div v-if="!firebaseReady" class="setup-notice">
        Firebase credentials are not configured yet. Copy <code>.env.example</code> to
        <code>.env</code> and add your Firebase Realtime Database settings to save and sync notes.
      </div>
    </header>

    <CreateNoteForm />

    <Notes />

    <transition name="modal">
      <UpdateModal v-if="showModal" :note="selectedNote" />
    </transition>
  </div>
</template>

<script>
import Notes from '@/components/Notes';
import CreateNoteForm from '@/components/Create';
import UpdateModal from '@/components/UpdateModal';
import { EventBus } from '@/EventBus.js';
import { autoExpand } from '@/utils';
import { firebase as fb } from '@/firebase';

export default {
  name: 'App',
  components: {
    Notes,
    CreateNoteForm,
    UpdateModal,
  },
  data() {
    return {
      selectedNote: null,
      showModal: false,
      firebaseReady: fb.isFirebaseConfigured,
    };
  },
  created() {
    EventBus.$on('note-selected', note => {
      this.selectedNote = note;
      this.showModal = true;
      document.body.classList.add('freeze');
    });

    EventBus.$on('modal-dismissed', () => {
      this.selectedNote = null;
      this.showModal = false;
      document.body.classList.remove('freeze');
    });
  },
  mounted() {
    document.addEventListener(
      'input',
      event => {
        if (event.target.tagName.toLowerCase() !== 'textarea') {
          return;
        }
        autoExpand(event.target);
      },
      false,
    );
  },
};
</script>

<style lang="scss">
@import './styles/main.scss';

.lab-header {
  text-align: center;
  margin: 0 auto 30px;
  max-width: 640px;

  h1 {
    color: $vue-navy;
    font-family: $ff-product;
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 6px;
  }

  p {
    color: $grey;
    font-size: $fz-sm;
  }

  .setup-notice {
    margin-top: 14px;
    padding: 10px 14px;
    border: 1px solid $light-grey;
    border-radius: $radius;
    background-color: #fff8e1;
    color: #5d4037;
    font-size: $fz-xs;
    line-height: 1.5;

    code {
      background: rgba(0, 0, 0, 0.06);
      padding: 1px 4px;
      border-radius: 3px;
    }
  }
}
</style>
