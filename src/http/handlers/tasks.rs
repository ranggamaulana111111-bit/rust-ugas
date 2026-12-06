use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::Task;

#[laravel::input(fills = Task)]
#[validate(anyone)]
pub struct NewTask {
    #[validate(required, max_length(255))]
    pub title: String,
}

pub async fn index() -> laravel::Result<Page> {
    let tasks = Task::query().latest(Task::created_at).get().await?;

    Ok(inertia::render("Tasks/Index", props! { tasks }))
}

pub async fn store(Valid(input): Valid<NewTask>) -> laravel::Result<Redirect> {
    create!(Task { ..input }).await?;

    Ok(Redirect::back())
}

pub async fn update(mut task: Task) -> laravel::Result<Redirect> {
    update!(task {
        completed: !task.completed
    })
    .await?;

    Ok(Redirect::back())
}

pub async fn destroy(task: Task) -> laravel::Result<Redirect> {
    task.delete().await?;

    Ok(Redirect::back())
}
