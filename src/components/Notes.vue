<template>
  <div class="notes">
    <Note
      v-for="(note, index) in notes"
      :key="index"
      :note="note"
    />
  </div>
</template>

<script>
import { db } from '@/firebase';
import Note from '@/components/Note';

export default {
  components: {
    Note,
  },
  data() {
    return {
      notes: [],
    };
  },
  mounted() {
    db.getNotes(snapshot => {
      if (!snapshot) {
        this.notes = [];
        return;
      }
      const notes = snapshot.val();
      if (!notes) {
        this.notes = [];
        return;
      }
      // Make sure the notes show up in reverse chronological order
      this.notes = Object.keys(notes)
        .map(i => notes[i])
        .reverse();
    });
  },
};
</script>

<style lang="scss">
.notes {
  display: grid;
  grid-gap: 20px;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  position: relative;
  margin: 50px auto;
}
</style>
