use laravel::prelude::*;
use serde_json::json;

use crate::http::handlers::academic_agent;

pub fn routes(route: &mut Router) {
    route.get("/version", async || Json(json!({ "laravel": laravel::VERSION })));
    route.get("/agent", academic_agent::show);

    route.fallback(async || laravel::abort(404));
}
