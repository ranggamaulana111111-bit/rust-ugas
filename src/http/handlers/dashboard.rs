use laravel::inertia::{self, Page, props};

use crate::academic;

pub async fn show() -> Page {
    inertia::render("Dashboard", props! { overview => academic::overview() })
}
