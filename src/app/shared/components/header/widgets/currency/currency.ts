import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";

import { ICurrency } from "../../../../../shared/interface/property";
import { PropertyService } from "../../../../../shared/services/property.service";
import { ClickOutsideDirective } from "../../../../directive/outside.directive";
import { FeatherIcons } from "../../../ui/feather-icons/feather-icons";
import { StorageService } from "../../../../../core/platform/storage.service";

/** ✅ SSR-safe storage wrapper */

@Component({
  selector: "app-currency",
  imports: [FeatherIcons, CommonModule, ClickOutsideDirective],
  templateUrl: "./currency.html",
  styleUrls: ["./currency.scss"],
})
export class Currency implements OnInit {
  private propertyService = inject(PropertyService);
  private storage = inject(StorageService); // ✅ use SSR-safe storage

  public currencyOpen = false;

  public currencies: ICurrency[] = [
    { name: "Dollar", currency: "USD", symbol: "$", price: 1 },
    { name: "Euro",   currency: "EUR", symbol: "€", price: 0.95 },
    { name: "Rupees", currency: "INR", symbol: "₹", price: 83.22 },
    { name: "Pound",  currency: "GBP", symbol: "£", price: 0.82 },
  ];

  ngOnInit(): void {
    // ✅ try to restore saved currency (safe on server too)
    const saved = this.storage.getItem("currency");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as ICurrency;
        this.propertyService.Currency = parsed;
      } catch {}
    }
  }

  openCurrency() {
    this.currencyOpen = !this.currencyOpen;
  }

  changeCurrency(currency: ICurrency) {
    this.propertyService.Currency = currency;
    // ✅ SSR-safe write (no direct localStorage)
    this.storage.setItem("currency", JSON.stringify(currency));
    this.currencyOpen = false;
  }
}
