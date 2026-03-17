let contacts = [];

let form = document.getElementById("contact-form");

function addContact() {
  let name = document.getElementById("contact-name").value.trim();
  let phone = document.getElementById("contact-phone").value.trim();
  let email = document.getElementById("contact-email").value.trim();

  let newContact = {
    name,
    phone,
    email,
  };

  contacts.push(newContact);

  renderContacts();
  form.reset();

  alert("Thêm liên hệ thành công");
}

function deleteContact(index) {
  if (confirm("Bạn có chắc muốn xóa không")) {
    contacts.splice(index, 1);
    renderContacts();
  }
}

function renderContacts() {
  let tbody = document.getElementById("contact-tbody");
  tbody.innerHTML = "";

  contacts.forEach((contact, index) => {
    let row = `
      <tr>
        <td>${index + 1}</td>
        <td>${contact.name}</td>
        <td>${contact.phone}</td>
        <td>${contact.email}</td>
        <td>
          <div class="action-buttons">
            <button class="btn-edit" onclick="editContact(${index})">Sửa</button>
            <button class="btn-delete" onclick="deleteContact(${index})">Xóa</button>
          </div>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}
form.addEventListener("submit", function (e) {
  e.preventDefault();
  addContact();
});