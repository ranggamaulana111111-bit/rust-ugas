use laravel::prelude::*;

use crate::academic;

#[laravel::query]
pub struct AgentQuestion {
    #[default]
    pub q: String,
    #[default]
    pub semester: String,
}

pub async fn show(Query(question): Query<AgentQuestion>) -> Json<academic::agent::AgentReply> {
    Json(academic::agent::answer(&question.q, &question.semester))
}
