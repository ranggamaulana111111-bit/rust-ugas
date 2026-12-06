use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::{dashboard, tasks};

pub fn routes(route: &mut Router) {
    route.get("/", dashboard::show);

    route.get("/tasks", tasks::index);
    route.post("/tasks", tasks::store);
    route.patch("/tasks/{task}", tasks::update);
    route.delete("/tasks/{task}", tasks::destroy);

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
