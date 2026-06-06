const pixKey = "85985076777";
const modal = document.querySelector("#pix-modal");
const modalItem = document.querySelector("#modal-item");
const copyStatus = document.querySelector("#copy-status");
const copyButton = document.querySelector("#copy-pix");
const whatsappLink = document.querySelector("#whatsapp-link");

let currentGift = {
  name: "",
  price: "",
};

function formatCurrency(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

async function copyPixKey() {
  try {
    await navigator.clipboard.writeText(pixKey);
    copyStatus.textContent = "Chave Pix copiada. Agora é só colar no app do banco.";
  } catch {
    copyStatus.textContent = "Copie a chave Pix acima e use no app do banco.";
  }
}

function openModal(gift) {
  currentGift = gift;
  const price = formatCurrency(gift.price);
  const message = `Oi! Quero presentear Juliana e Diego com: ${gift.name} (${price}). Pix enviado para ${pixKey}.`;

  modalItem.textContent = `${gift.name} - ${price}`;
  copyStatus.textContent = "";
  whatsappLink.href = `https://wa.me/558598507677?text=${encodeURIComponent(message)}`;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  copyPixKey();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".gift-card").forEach((card) => {
  const button = card.querySelector("button");

  button.addEventListener("click", () => {
    openModal({
      name: card.dataset.name,
      price: card.dataset.price,
    });
  });
});

document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeModal);
});

copyButton.addEventListener("click", copyPixKey);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});
