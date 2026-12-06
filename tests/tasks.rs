use laravel::testing::prelude::*;

#[laravel::test]
async fn the_task_list_page_renders(app: Application) {
    app.get("/tasks")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Tasks/Index")
        .has("tasks");
}

#[laravel::test]
async fn a_task_can_be_created(app: Application) {
    app.post("/tasks")
        .json(json!({ "title": "Belajar Laravel for Rust" }))
        .await
        .assert_redirect();

    app.assert_database_has("tasks", json!({ "title": "Belajar Laravel for Rust" }))
        .await;
}
