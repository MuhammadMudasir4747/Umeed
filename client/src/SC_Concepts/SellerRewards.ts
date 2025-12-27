// Gamification logic for seller engagement

// Gives points to sellers
// Encourages positive behavior
// Assigns badges based on performance
// if (this.points >= 100) return "Gold Seller";
// Motivates sellers & NGOs
// Encourages adding more items
// Increases platform engagement


export class SellerRewards {
  private points: number = 0;

  addProductPoints() {
    this.points += 10;
  }

  successfulSalePoints() {
    this.points += 20;
  }

  getBadge() {
    if (this.points >= 100) return "Gold Seller";
    if (this.points >= 50) return "Silver Seller";
    return "New Seller";
  }
}
