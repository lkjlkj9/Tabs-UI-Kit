const tabs = [
  {
    id: 1,
    alert: false,
    done: false,
  },
  {
    id: 2,
    alert: false,
    done: true,
  },
  {
    id: 3,
    alert: true,
    done: false,
  },
  {
    id: 4,
    alert: false,
    done: false,
  },
  {
    id: 5,
    alert: false,
    done: false,
  },
  {
    id: 6,
    alert: false,
    done: false,
  },
  {
    id: 7,
    alert: false,
    done: false,
  },
];

const tabsBox = document.querySelector(".tabs-box");

function createTabs(tabs, tabsBox) {
  tabs.forEach((tab) => {
    const tabName = document.createElement("span");
    tabName.textContent = `Tab${tab.id}`;
    tabName.classList.add("tab");

    const done = document.createElement("i");
    done.classList.add("fa-solid", "fa-circle-check", "done");
    if (tab.done === true) {
      done.classList.add("active")};
    
    const alert = document.createElement("img");
    alert.src = "icon.svg";
    alert.classList.add("alert");
    if (tab.alert) {
      alert.classList.add("active")}
    tabName.append(done, alert);

    tabsBox.append(tabName);
  });
}

createTabs(tabs, tabsBox);

tabsBox.addEventListener("click", (e) => {
  const clickTab = e.target.closest(".tab");

  if (!clickTab) return;
  
document.querySelectorAll('.tab').forEach((tab) => {
    tab.classList.remove("active");
  });
  clickTab.classList.add("active");
});
