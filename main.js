let tasks = [
  {
    title: "دراسة الجافا سكريبت",
    date: "07/10/2023",
    time: "11:00:00",
    isDone: false,
  },
];

newItem(tasks);

function getTasksFromStorage() {
  let retrievedTasks = JSON.parse(localStorage.getItem("tasks"));
  // if (retrievedTasks) {
  //   tasks = retrievedTasks;
  // } else {
  //   tasks = [];
  // }
  tasks = retrievedTasks ?? [];
}

getTasksFromStorage();

document.getElementById("addNewTask").addEventListener("click", function () {
  let newTask = prompt("ادخل المهمة الجديدة");
  date = new Date();
  time = date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds();
  let taskObj = {
    title: newTask,
    date: date.toLocaleDateString(),
    time: time,
    isDone: false,
  };
  tasks.push(taskObj);

  storeTasks(tasks);

  newItem(tasks);
});



function newItem(array) {
  document.getElementById("tasks").innerHTML = "";

  for (let task of array) {
    let content = `
            <!-- task -->
            <div class="task ${task.isDone ? "done" : ""}" style="margin-bottom: 10px">
              <!-- Start Tasks Info -->
              <div style="width: 70%">
                <h2>${task.title}</h2>
                <div>
                  <span class="material-symbols-outlined"> calendar_month </span
                  ><span>${task.date}</span>
                  <span class="material-symbols-outlined"> schedule </span
                  ><span>${task.time}</span>
                </div>
              </div>
              <!-- End Tasks Info -->

              <!-- Start Tasks Actions -->
              <div
                style="
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  width: 20%;
                "
              >
                <button
                  class="circuler"
                  onclick="deleteTask(tasks, ${array.indexOf(task)})"
                  style="background-color: rgba(114, 0, 0); color: white"
                >
                  <span class="material-symbols-outlined"> delete </span>
                </button>

                ${
                  task.isDone
                    ? `<button
                  class="circuler"
                  onclick="toggleTask(tasks, ${array.indexOf(task)})"
                  style="background-color: rgb(118, 0, 101); color: white"
                >
                  <span class="material-symbols-outlined"> cancel </span>
                </button>`
                    : `<button
                  class="circuler"
                  onclick="toggleTask(tasks, ${array.indexOf(task)})"
                  style="background-color: rgb(18, 101, 18); color: white"
                >
                  <span class="material-symbols-outlined"> done </span>
                </button>`
                }

                <button
                  class="circuler"
                  onclick="editTask(tasks, ${array.indexOf(task)})"
                  style="background-color: rgb(45, 45, 117); color: white"
                >
                  <span class="material-symbols-outlined"> edit </span>
                </button>
              </div>
              <!-- End Tasks Actions -->
            </div>
            <!-- task -->

`;

    document.getElementById("tasks").innerHTML += content;
  }
}

function deleteTask(arr, index) {
  let taskTitle = arr[index].title;
  let confirmed = confirm(`هل أنت متأكد من حذف المهمة "${taskTitle}"؟`);
  if (confirmed && index >= 0 && index < arr.length) {
    arr.splice(index, 1);
  }
  storeTasks(arr);
  newItem(arr);
  return arr;
}

function editTask(arr, index) {
  let taskTitle = arr[index].title;
  let newTitle = prompt(`تعديل المهمة "${taskTitle}"`, taskTitle);
  if (newTitle !== null && newTitle.trim() !== "") {
    arr[index].title = newTitle.trim();
  }
  storeTasks(arr);
  newItem(arr);
  return arr;
}

function toggleTask(arr, index) {
  let task = arr[index];
  task.isDone = !task.isDone;
  newItem(arr);
}

// STIRAGE FUNCTIONS
function storeTasks(arr) {
  let tasks = JSON.stringify(arr);
  localStorage.setItem("tasks", tasks);
}
