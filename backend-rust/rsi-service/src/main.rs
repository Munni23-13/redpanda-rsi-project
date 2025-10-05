fn calculate_rsi(prices: &[f64], period: usize) -> f64 {
    if prices.len() < period + 1 {
        return 0.0;
    }
    let mut gains = 0.0;
    let mut losses = 0.0;
    for i in 1..=period {
        let diff = prices[i] - prices[i - 1];
        if diff > 0.0 {
            gains += diff;
        } else {
            losses -= diff;
        }
    }
    if losses == 0.0 {
        return 100.0;
    }
    let rs = gains / losses;
    100.0 - (100.0 / (1.0 + rs))
}

fn main() {
    let prices = vec![45.0, 46.0, 47.0, 44.0, 43.0, 42.0, 44.0, 46.0, 48.0, 47.0, 49.0, 50.0, 51.0, 50.0, 49.0];
    let rsi = calculate_rsi(&prices, 14);
    println!("Simulated RSI: {}", rsi);
}
