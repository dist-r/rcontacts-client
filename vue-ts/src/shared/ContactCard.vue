<script setup lang="ts">

interface Contact {
  name: string,
  email: string, 
  phone: string
}

interface Props {
  contact: Contact
}

const props = defineProps<Props>()

const emit = defineEmits(["edit", "delete"]);

const onEdit = () => {
  emit("edit");
}

const onDelete = () => {
  emit("delete")
}

</script>

<template>
  <div class="flex">
    <div>Contact Card</div>
    <div></div>

    <div class="">
      <span>{{ props.contact.name }}</span>
      <span>{{ props.contact.email }}</span>
      <span>{{ props.contact.phone }}</span>
    </div>

    <div class="">

      <!-- Edit Button -->
      <button @click="onEdit">
        edit
      </button>

      <!-- Delete Button -->
       <button @click="onDelete">
          delete
       </button>
    </div>
  </div>
</template>