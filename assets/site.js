(() => {
  const menuButton = document.querySelector("[data-menu-button]");
  const navigation = document.querySelector("[data-navigation]");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
        menuButton.focus();
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const packageSelect = document.querySelector("#service");
  if (packageSelect instanceof HTMLSelectElement) {
    const requestedPackage = new URLSearchParams(window.location.search).get("package");
    const packageValues = {
      basic: "website-basic",
      business: "website-business",
      professional: "website-professional"
    };
    const selectedValue = packageValues[requestedPackage];
    if (selectedValue && [...packageSelect.options].some((option) => option.value === selectedValue)) {
      packageSelect.value = selectedValue;
    }
  }

  const workflowButton = document.querySelector("[data-workflow-start]");
  const workflowTitle = document.querySelector("[data-workflow-title]");
  const workflowDetail = document.querySelector("[data-workflow-detail]");
  const workflowProgress = document.querySelector("[data-workflow-progress]");
  const workflowStages = [...document.querySelectorAll("[data-stage]")];
    let workflowTimer = null;
    let workflowIndex = -1;

    const workflowSteps = [
      ["Enquiry received", "A fictional enquiry arrives from the website form."],
      ["Lead recorded", "The lead is added to a CRM with a clear status and source."],
      ["Team notified", "The responsible team is notified without exposing customer data publicly."],
      ["Follow-up set", "A follow-up task and due time are created for the assigned owner."],
      ["Status updated", "The lead status changes and the activity history remains consistent."]
    ];

    if (workflowButton instanceof HTMLButtonElement &&
        workflowTitle instanceof HTMLElement &&
        workflowDetail instanceof HTMLElement &&
        workflowProgress instanceof HTMLElement) {
      workflowButton.addEventListener("click", () => {
        if (workflowTimer) window.clearInterval(workflowTimer);
        workflowIndex = 0;
        workflowButton.innerHTML = "Restart demonstration <span aria-hidden=\"true\">↻</span>";

        const runStep = () => {
          workflowStages.forEach((stage, index) => {
            stage.classList.toggle("is-active", index === workflowIndex);
          });
          const [title, detail] = workflowSteps[workflowIndex];
          workflowTitle.textContent = title;
          workflowDetail.textContent = detail;
          workflowProgress.style.width = `${((workflowIndex + 1) / workflowSteps.length) * 100}%`;
          workflowIndex += 1;
          if (workflowIndex >= workflowSteps.length) {
            window.clearInterval(workflowTimer);
            workflowTimer = null;
          }
        };

        runStep();
        workflowIndex = 1;
        workflowTimer = window.setInterval(runStep, 1250);
      });
  }

  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const projectItems = [...document.querySelectorAll("[data-category]")];

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;
      filterButtons.forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      projectItems.forEach((project) => {
        project.hidden =
          selectedFilter !== "all" && project.dataset.category !== selectedFilter;
      });
    });
  });

  const form = document.querySelector("[data-contact-form]");
  const status = document.querySelector("[data-form-status]");
  const submitButton = form?.querySelector('button[type="submit"]');

  if (form instanceof HTMLFormElement && status instanceof HTMLElement && submitButton) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      status.textContent = "";
      status.className = "form-status";

      if (!form.reportValidity()) {
        const firstInvalid = form.querySelector(":invalid");
        if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
        return;
      }

      const honeypot = form.elements.namedItem("company_fax");
      if (honeypot instanceof HTMLInputElement && honeypot.value) {
        status.textContent = "We couldn’t send your message. Please try again.";
        status.classList.add("is-error");
        return;
      }

      const endpoint = window.VELOCE_CONFIG?.formEndpoint?.trim();
      if (!endpoint) {
        status.textContent = "This form is not connected yet, so your message has not been sent.";
        status.classList.add("is-error");
        return;
      }

      submitButton.disabled = true;
      submitButton.textContent = "Sending…";
      form.setAttribute("aria-busy", "true");

      try {
        const formData = new FormData(form);
        formData.delete("company_fax");
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(Object.fromEntries(formData.entries()))
        });

        if (!response.ok) throw new Error(`Form endpoint returned ${response.status}`);
        form.reset();
        status.textContent = "Thanks for getting in touch. Your enquiry has been sent.";
        status.classList.add("is-success");
      } catch {
        status.textContent =
          "Your enquiry couldn’t be sent just now. Please try again later.";
        status.classList.add("is-error");
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send enquiry";
        form.removeAttribute("aria-busy");
      }
    });
  }
})();
