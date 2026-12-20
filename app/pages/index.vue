<template>
  <div class="container d-flex justify-content-center align-items-center min-vh-100">
    <template v-if="!loading">
      <div class="row pt-4 pb-4 w-100">
        <div class="col-sm-12 mb-2">
          <h3>
            My todo list
          </h3>
        </div>
        <div class="col-sm-12 mb-2">
          <input
            v-model="taskName"
            type="text"
            class="form-control"
            placeholder="Enter new task..."
            @keyup.enter="addNewTask"
          >
        </div>
        <div class="col-sm-12 mb-2">
          <div class="progress">
            <div
              class="progress-bar progress-bar-striped progress-bar-animated"
              :class="returnCompletedTasks === tasks.length ? 'bg-success' : 'bg-primary'"
              role="progressbar"
              aria-valuemin="0"
              aria-valuemax="100"
              :aria-valuenow="progress"
              :style="{ width: `${progress}%` }"
            >
              {{ progress.toFixed(0) }}
            </div>
          </div>
        </div>
        <div class="col-sm-12 mb-1">
          <ul class="nav nav-tabs" role="tablist">
            <li v-for="tab in tabs" :key="tab.filter" class="nav-item" role="presentation">
              <a
                href="#"
                class="nav-link"
                :class="{ active: filterBy === tab.filter }"
                role="tab"
                :aria-selected="filterBy === tab.filter"
                @click.prevent="filterTasks(tab.filter)"
              >{{ tab.title }}</a>
            </li>
          </ul>
        </div>
        <div v-if="returnTasks.length" class="col-sm-12">
          <div class="list-group">
            <transition-group name="list" tag="div">
              <div
                v-for="(task, index) in returnTasks"
                :key="`taskItem_${index}`"
                class="list-group-item d-flex justify-content-between align-items-center"
              >
                <div class="d-flex align-items-center">
                  <div class="custom-control custom-checkbox">
                    <input
                      :id="`task_${index}`"
                      v-model="task.completed"
                      type="checkbox"
                      class="custom-control-input"
                      autocomplete="off"
                    >
                    <label :for="`task_${index}`" class="custom-control-label" />
                  </div>
                  <label :for="`task_${index}`" class="ml-2 mb-0 clickable">{{ task.name }}</label>
                </div>
                <svg class="icon clickable text-danger" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" @click="deleteTask(task)">
                  <path fill-rule="evenodd" d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1H2.5zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5zM8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5zm3 .5a.5.5 0 0 0-1 0v7a.5.5 0 0 0 1 0v-7z" />
                </svg>
              </div>
            </transition-group>
          </div>
        </div>
        <div v-else class="col-sm-12">
          <div class="alert alert-primary" role="alert">
            <svg class="icon text-primary mr-2" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
            </svg>
            {{ ' ' }}
            <span v-if="filterBy === 'completed'">You do not have any completed task.</span>
            <span v-else-if="filterBy === 'in-progress'">You do not have any task that you can complete.</span>
            <span v-else>Please add task in your list</span>
          </div>
        </div>
        <footer class="mt-2">
          <div class="col-sm-12">
            <span>2020 © <a href="https://ndragun92.github.io/portfolio/" target="_blank">Nemanja Dragun.</a> All Rights Reserved</span>
          </div>
        </footer>
      </div>
    </template>
    <template v-else>
      <div class="spinner-grow text-primary" role="status" aria-label="Loading" />
    </template>
    <div class="toaster" aria-live="assertive">
      <transition-group name="toast-fade">
        <div v-for="toast in toasts" :key="toast.id" class="toast show success-toast" role="alert">
          <div class="toast-header">
            <strong class="mr-2">Success</strong>
            <button type="button" class="close ml-auto mb-1" aria-label="Close" @click="closeToast(toast.id)">
              ×
            </button>
          </div>
          <div class="toast-body">
            {{ toast.message }}
          </div>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    taskName: '',
    filterBy: 'all',
    tasks: [],
    loading: true,
    toasts: [],
    nextToastId: 1,
    tabs: [
      { title: 'All', filter: 'all' },
      { title: 'Completed', filter: 'completed' },
      { title: 'In progress', filter: 'in-progress' }
    ]
  }),
  computed: {
    returnCompletedTasks () {
      return this.tasks.filter(obj => obj.completed).length
    },
    progress () {
      return this.tasks.length ? this.returnCompletedTasks / this.tasks.length * 100 : 0
    },
    returnTasks () {
      const { filterBy } = this
      if (filterBy === 'completed') {
        return this.tasks.filter(obj => obj.completed)
      }
      if (filterBy === 'in-progress') {
        return this.tasks.filter(obj => !obj.completed)
      }
      return this.tasks
    }
  },
  watch: {
    tasks: {
      handler (val) {
        if (val.length) {
          if (val.length === this.returnCompletedTasks) {
            this.showToast('Completed all tasks!', 2000)
          }
        }
        localStorage.setItem('tasks', JSON.stringify(val))
      },
      deep: true
    }
  },
  mounted () {
    if (localStorage.getItem('tasks')) {
      this.tasks = JSON.parse(localStorage.getItem('tasks'))
    }
    setTimeout(() => {
      this.loading = false
    }, 2000)
  },
  methods: {
    showToast (message, hideDelay) {
      const id = this.nextToastId++
      this.toasts.unshift({ id, message })
      setTimeout(() => this.closeToast(id), hideDelay)
    },
    closeToast (id) {
      this.toasts = this.toasts.filter(toast => toast.id !== id)
    },
    filterTasks (by) {
      this.filterBy = by
    },
    addNewTask () {
      if (this.taskName.trim()) {
        this.tasks.push({
          completed: false,
          name: this.taskName
        })
        this.taskName = ''
      }
    },
    deleteTask (task) {
      const index = this.tasks.indexOf(task)
      if (index > -1) {
        this.tasks.splice(index, 1)
      }
      this.showToast('Deleted task!', 1000)
    }
  }
}
</script>

<style lang="css">
.clickable {
  cursor: pointer;
}
.list-enter-active {
  transition: all 1s;
}
.list-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}
.icon {
  overflow: visible;
  width: 1em;
  height: 1em;
  vertical-align: -0.15em;
}
.toaster {
  position: fixed;
  top: 0.5rem;
  right: 0.5rem;
  z-index: 1100;
  width: 350px;
  max-width: calc(100% - 1rem);
}
.success-toast {
  color: #155724;
  background-color: #e6f5e9;
  border-color: rgba(195, 230, 203, 0.85);
}
.success-toast .toast-header {
  color: #155724;
  background-color: rgba(212, 237, 218, 0.85);
  border-bottom-color: rgba(195, 230, 203, 0.85);
}
.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: opacity 0.15s linear;
}
/* .toast keeps these stronger than the opacity of Bootstrap's .toast.show */
.toast.toast-fade-enter-from,
.toast.toast-fade-leave-to {
  opacity: 0;
}
</style>
