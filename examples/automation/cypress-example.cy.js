/**
 * Contoh Test Automation dengan Cypress
 * Skenario: E-Commerce Checkout Flow
 *
 * Mendemonstrasikan pola AI-assisted testing:
 * - Custom commands yang di-generate AI
 * - Test flow yang di-refine manual
 * - Data-driven testing
 */

// =============================================================================
// CUSTOM COMMANDS
// [AI-GENERATED] Dibuat menggunakan prompt:
// "Buatkan Cypress custom commands untuk e-commerce: login, add to cart,
//  fill checkout form, dan verify order summary"
// =============================================================================

Cypress.Commands.add("loginAsUser", (username = "testuser", password = "Password123") => {
  cy.session([username, password], () => {
    cy.visit("/login");
    cy.get('[data-testid="username"]').type(username);
    cy.get('[data-testid="password"]').type(password);
    cy.get('[data-testid="login-button"]').click();
    cy.url().should("include", "/dashboard");
  });
});

Cypress.Commands.add("addProductToCart", (productId) => {
  // [MANUALLY REFINED] Tambahkan intercept untuk memastikan API call selesai
  cy.intercept("POST", "/api/cart/items").as("addToCart");
  cy.get(`[data-testid="product-${productId}"]`)
    .find('[data-testid="add-to-cart-btn"]')
    .click();
  cy.wait("@addToCart").its("response.statusCode").should("eq", 200);
});

Cypress.Commands.add(
  "fillCheckoutForm",
  ({
    name = "Budi Santoso",
    email = "budi@example.com",
    phone = "081234567890",
    address = "Jl. Sudirman No. 1, Jakarta Pusat",
    city = "Jakarta",
    postalCode = "10220",
  } = {}) => {
    cy.get('[data-testid="checkout-name"]').clear().type(name);
    cy.get('[data-testid="checkout-email"]').clear().type(email);
    cy.get('[data-testid="checkout-phone"]').clear().type(phone);
    cy.get('[data-testid="checkout-address"]').clear().type(address);
    cy.get('[data-testid="checkout-city"]').clear().type(city);
    cy.get('[data-testid="checkout-postal"]').clear().type(postalCode);
  }
);

Cypress.Commands.add("selectShipping", (method = "regular") => {
  cy.get(`[data-testid="shipping-${method}"]`).click();
  // [MANUALLY REFINED] Tunggu sampai ongkir terupdate
  cy.get('[data-testid="shipping-cost"]').should("not.contain", "Menghitung...");
});

Cypress.Commands.add("selectPayment", (method = "bank_transfer") => {
  cy.get(`[data-testid="payment-${method}"]`).click();
});

// =============================================================================
// TEST SUITE: FULL CHECKOUT FLOW
// [AI-GENERATED] Struktur test, [MANUALLY REFINED] assertions dan error handling
// =============================================================================

describe("E-Commerce Checkout Flow", () => {
  beforeEach(() => {
    cy.loginAsUser();
    // [MANUALLY REFINED] Reset cart state sebelum setiap test
    cy.request("DELETE", "/api/cart").then((resp) => {
      expect(resp.status).to.eq(200);
    });
  });

  // =========================================================================
  // ADD TO CART
  // =========================================================================

  describe("Tambah Produk ke Keranjang", () => {
    beforeEach(() => {
      cy.visit("/products");
    });

    // [AI-GENERATED] Happy path add to cart
    it("berhasil menambahkan satu produk ke keranjang", () => {
      cy.addProductToCart("PROD-001");

      cy.get('[data-testid="cart-badge"]').should("contain", "1");
      cy.get('[data-testid="cart-badge"]').should("be.visible");
    });

    it("berhasil menambahkan beberapa produk berbeda", () => {
      cy.addProductToCart("PROD-001");
      cy.addProductToCart("PROD-002");
      cy.addProductToCart("PROD-003");

      cy.get('[data-testid="cart-badge"]').should("contain", "3");
    });

    // [MANUALLY REFINED] Test untuk menambah quantity produk yang sama
    it("menambah quantity jika produk yang sama ditambahkan lagi", () => {
      cy.addProductToCart("PROD-001");
      cy.addProductToCart("PROD-001");

      cy.visit("/cart");
      cy.get('[data-testid="item-PROD-001-qty"]').should("contain", "2");
      // Badge menunjukkan 1 jenis produk, bukan total quantity
      cy.get('[data-testid="cart-badge"]').should("contain", "1");
    });

    // [MANUALLY REFINED] Edge case: produk habis
    it("menampilkan notifikasi jika stok habis", () => {
      cy.intercept("POST", "/api/cart/items", {
        statusCode: 400,
        body: { error: "Stok produk habis" },
      }).as("addOutOfStock");

      cy.get('[data-testid="product-PROD-OOS"]')
        .find('[data-testid="add-to-cart-btn"]')
        .click();

      cy.wait("@addOutOfStock");
      cy.get('[data-testid="toast-error"]')
        .should("be.visible")
        .and("contain", "Stok produk habis");
    });
  });

  // =========================================================================
  // CHECKOUT FORM
  // =========================================================================

  describe("Form Checkout", () => {
    beforeEach(() => {
      // Siapkan cart dengan satu produk
      cy.request("POST", "/api/cart/items", {
        productId: "PROD-001",
        quantity: 1,
      });
      cy.visit("/checkout");
    });

    // [AI-GENERATED] Validasi form checkout
    it("menampilkan ringkasan pesanan yang benar", () => {
      cy.get('[data-testid="order-summary"]').within(() => {
        cy.get('[data-testid="summary-product-name"]').should("exist");
        cy.get('[data-testid="summary-subtotal"]').should("exist");
      });
    });

    it("memvalidasi field wajib saat submit kosong", () => {
      cy.get('[data-testid="place-order-btn"]').click();

      // [MANUALLY REFINED] Cek semua field error muncul
      const requiredFields = [
        "checkout-name",
        "checkout-email",
        "checkout-phone",
        "checkout-address",
      ];

      requiredFields.forEach((field) => {
        cy.get(`[data-testid="${field}-error"]`)
          .should("be.visible")
          .and("not.be.empty");
      });
    });

    // [AI-GENERATED] Validasi format email
    it("menolak email dengan format tidak valid", () => {
      cy.fillCheckoutForm({ email: "bukan-email-valid" });
      cy.get('[data-testid="place-order-btn"]').click();

      cy.get('[data-testid="checkout-email-error"]')
        .should("be.visible")
        .and("contain", "Format email tidak valid");
    });

    // [AI-GENERATED] Validasi nomor telepon
    it("menolak nomor telepon yang terlalu pendek", () => {
      cy.fillCheckoutForm({ phone: "0812" });
      cy.get('[data-testid="place-order-btn"]').click();

      cy.get('[data-testid="checkout-phone-error"]')
        .should("be.visible")
        .and("contain", "Nomor telepon tidak valid");
    });

    // [MANUALLY REFINED] Test shipping cost calculation
    it("menghitung ongkos kirim sesuai metode pengiriman", () => {
      cy.fillCheckoutForm();

      cy.selectShipping("regular");
      cy.get('[data-testid="shipping-cost"]').invoke("text").then((regularCost) => {
        cy.selectShipping("express");
        cy.get('[data-testid="shipping-cost"]').invoke("text").should((expressCost) => {
          // Express harus lebih mahal dari regular
          const regular = parseInt(regularCost.replace(/\D/g, ""));
          const express = parseInt(expressCost.replace(/\D/g, ""));
          expect(express).to.be.greaterThan(regular);
        });
      });
    });

    // [MANUALLY REFINED] Test total calculation
    it("menghitung total pesanan dengan benar (subtotal + ongkir)", () => {
      cy.fillCheckoutForm();
      cy.selectShipping("regular");

      cy.get('[data-testid="summary-subtotal"]')
        .invoke("text")
        .then((subtotalText) => {
          cy.get('[data-testid="shipping-cost"]')
            .invoke("text")
            .then((shippingText) => {
              const subtotal = parseInt(subtotalText.replace(/\D/g, ""));
              const shipping = parseInt(shippingText.replace(/\D/g, ""));
              const expectedTotal = subtotal + shipping;

              cy.get('[data-testid="order-total"]')
                .invoke("text")
                .then((totalText) => {
                  const total = parseInt(totalText.replace(/\D/g, ""));
                  expect(total).to.eq(expectedTotal);
                });
            });
        });
    });
  });

  // =========================================================================
  // PAYMENT
  // =========================================================================

  describe("Pembayaran", () => {
    beforeEach(() => {
      cy.request("POST", "/api/cart/items", {
        productId: "PROD-001",
        quantity: 2,
      });
      cy.visit("/checkout");
      cy.fillCheckoutForm();
      cy.selectShipping("regular");
    });

    // [AI-GENERATED] Test metode pembayaran
    it("menampilkan semua metode pembayaran yang tersedia", () => {
      const paymentMethods = ["bank_transfer", "credit_card", "ewallet"];

      paymentMethods.forEach((method) => {
        cy.get(`[data-testid="payment-${method}"]`).should("exist").and("be.visible");
      });
    });

    it("menampilkan detail bank transfer setelah dipilih", () => {
      cy.selectPayment("bank_transfer");

      cy.get('[data-testid="bank-transfer-details"]').should("be.visible");
      cy.get('[data-testid="bank-account-number"]').should("not.be.empty");
    });

    // [MANUALLY REFINED] Test credit card form validation
    it("memvalidasi format nomor kartu kredit", () => {
      cy.selectPayment("credit_card");

      cy.get('[data-testid="cc-number"]').type("1234");
      cy.get('[data-testid="cc-number"]').blur();

      cy.get('[data-testid="cc-number-error"]')
        .should("be.visible")
        .and("contain", "Nomor kartu tidak valid");
    });

    it("memformat nomor kartu kredit otomatis (spasi setiap 4 digit)", () => {
      cy.selectPayment("credit_card");

      cy.get('[data-testid="cc-number"]').type("4111111111111111");
      cy.get('[data-testid="cc-number"]').should(
        "have.value",
        "4111 1111 1111 1111"
      );
    });

    // [AI-GENERATED] Complete order flow
    it("berhasil menyelesaikan order dengan bank transfer", () => {
      cy.intercept("POST", "/api/orders").as("createOrder");

      cy.selectPayment("bank_transfer");
      cy.get('[data-testid="place-order-btn"]').click();

      cy.wait("@createOrder").its("response.statusCode").should("eq", 201);

      // Redirect ke halaman konfirmasi
      cy.url().should("include", "/order-confirmation");
      cy.get('[data-testid="order-id"]').should("exist");
      cy.get('[data-testid="order-status"]').should("contain", "Menunggu Pembayaran");
    });

    // [MANUALLY REFINED] Test double submit prevention
    it("mencegah double submit saat proses pembayaran", () => {
      let orderCallCount = 0;

      cy.intercept("POST", "/api/orders", (req) => {
        orderCallCount++;
        req.reply({
          statusCode: 201,
          body: { orderId: "ORD-001", status: "pending" },
          delay: 2000,
        });
      }).as("createOrder");

      cy.selectPayment("bank_transfer");
      cy.get('[data-testid="place-order-btn"]').click();

      // Tombol harus disabled setelah klik pertama
      cy.get('[data-testid="place-order-btn"]').should("be.disabled");

      // Paksa klik lagi (seharusnya tidak mengirim request baru)
      cy.get('[data-testid="place-order-btn"]').click({ force: true });

      cy.wait("@createOrder").then(() => {
        expect(orderCallCount).to.eq(1);
      });
    });

    // [MANUALLY REFINED] Test error handling saat pembayaran gagal
    it("menampilkan error message jika order gagal dibuat", () => {
      cy.intercept("POST", "/api/orders", {
        statusCode: 500,
        body: { error: "Terjadi kesalahan pada server" },
      }).as("createOrderFailed");

      cy.selectPayment("bank_transfer");
      cy.get('[data-testid="place-order-btn"]').click();

      cy.wait("@createOrderFailed");

      cy.get('[data-testid="toast-error"]')
        .should("be.visible")
        .and("contain", "Terjadi kesalahan");

      // Tombol harus bisa diklik lagi setelah error
      cy.get('[data-testid="place-order-btn"]').should("not.be.disabled");
    });
  });

  // =========================================================================
  // END-TO-END: FULL CHECKOUT JOURNEY
  // [AI-GENERATED] Skeleton, [MANUALLY REFINED] Detail assertions
  // =========================================================================

  describe("Full Journey: Browse -> Cart -> Checkout -> Konfirmasi", () => {
    it("menyelesaikan seluruh flow pembelian dari awal sampai akhir", () => {
      // 1. Browse produk
      cy.visit("/products");
      cy.get('[data-testid="product-list"]').should("be.visible");

      // 2. Tambah produk ke keranjang
      cy.addProductToCart("PROD-001");
      cy.get('[data-testid="cart-badge"]').should("contain", "1");

      // 3. Buka keranjang dan lanjut ke checkout
      cy.get('[data-testid="cart-icon"]').click();
      cy.url().should("include", "/cart");

      cy.get('[data-testid="cart-items"]').children().should("have.length", 1);

      cy.get('[data-testid="proceed-checkout-btn"]').click();
      cy.url().should("include", "/checkout");

      // 4. Isi form checkout
      cy.fillCheckoutForm({
        name: "Siti Rahayu",
        email: "siti@example.com",
        phone: "085678901234",
        address: "Jl. Gatot Subroto Kav. 42, Jakarta Selatan",
        city: "Jakarta",
        postalCode: "12930",
      });

      // 5. Pilih pengiriman dan pembayaran
      cy.selectShipping("regular");
      cy.selectPayment("bank_transfer");

      // 6. Place order
      cy.intercept("POST", "/api/orders").as("createOrder");
      cy.get('[data-testid="place-order-btn"]').click();
      cy.wait("@createOrder").its("response.statusCode").should("eq", 201);

      // 7. Verifikasi halaman konfirmasi
      cy.url().should("include", "/order-confirmation");
      cy.get('[data-testid="order-id"]').should("exist");
      cy.get('[data-testid="confirmation-email"]').should("contain", "siti@example.com");

      // [MANUALLY REFINED] Verifikasi cart sudah kosong setelah order
      cy.visit("/cart");
      cy.get('[data-testid="empty-cart-message"]').should("be.visible");
    });
  });
});
