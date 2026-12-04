"""initial_tubemind_schema

Revision ID: 214ebaf6ac5d
Revises: 
Create Date: 2026-11-22 19:16:00.709291
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = '214ebaf6ac5d'
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table('users',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('email', sa.String(length=255), nullable=False),
    sa.Column('hashed_password', sa.String(length=255), nullable=False),
    sa.Column('role', sa.String(length=32), nullable=False),
    sa.Column('is_active', sa.Boolean(), nullable=False),
    sa.Column('reset_token_hash', sa.String(length=128), nullable=True),
    sa.Column('reset_token_expires_at', sa.DateTime(timezone=True), nullable=True),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('users', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_users_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_users_email'), ['email'], unique=True)

    op.create_table('api_usage_logs',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=True),
    sa.Column('provider', sa.String(length=40), nullable=False),
    sa.Column('endpoint', sa.String(length=200), nullable=False),
    sa.Column('status_code', sa.Integer(), nullable=False),
    sa.Column('units_used', sa.Integer(), nullable=False),
    sa.Column('latency_ms', sa.Integer(), nullable=False),
    sa.Column('error_message', sa.Text(), nullable=True),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='SET NULL'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('api_usage_logs', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_api_usage_logs_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_api_usage_logs_provider'), ['provider'], unique=False)
        batch_op.create_index(batch_op.f('ix_api_usage_logs_user_id'), ['user_id'], unique=False)

    op.create_table('connected_youtube_channels',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('channel_id', sa.String(length=128), nullable=False),
    sa.Column('channel_title', sa.String(length=255), nullable=False),
    sa.Column('channel_thumbnail', sa.String(length=500), nullable=False),
    sa.Column('subscriber_count', sa.Integer(), nullable=False),
    sa.Column('encrypted_access_token', sa.Text(), nullable=False),
    sa.Column('encrypted_refresh_token', sa.Text(), nullable=False),
    sa.Column('token_expiry', sa.DateTime(timezone=True), nullable=True),
    sa.Column('scopes', sa.Text(), nullable=False),
    sa.Column('is_active', sa.Boolean(), nullable=False),
    sa.Column('is_demo_connection', sa.Boolean(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('connected_youtube_channels', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_connected_youtube_channels_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_connected_youtube_channels_user_id'), ['user_id'], unique=False)
        batch_op.create_index('ix_connected_yt_user_channel', ['user_id', 'channel_id'], unique=True)

    op.create_table('refresh_tokens',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('token_hash', sa.String(length=128), nullable=False),
    sa.Column('expires_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('revoked', sa.Boolean(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('refresh_tokens', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_refresh_tokens_token_hash'), ['token_hash'], unique=True)
        batch_op.create_index(batch_op.f('ix_refresh_tokens_user_id'), ['user_id'], unique=False)

    op.create_table('uploaded_media',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('original_filename', sa.String(length=255), nullable=False),
    sa.Column('stored_filename', sa.String(length=255), nullable=False),
    sa.Column('file_path', sa.String(length=500), nullable=False),
    sa.Column('mime_type', sa.String(length=100), nullable=False),
    sa.Column('file_size_bytes', sa.BigInteger(), nullable=False),
    sa.Column('duration_seconds', sa.Float(), nullable=False),
    sa.Column('width', sa.Integer(), nullable=False),
    sa.Column('height', sa.Integer(), nullable=False),
    sa.Column('aspect_ratio', sa.String(length=20), nullable=False),
    sa.Column('frame_rate', sa.Float(), nullable=False),
    sa.Column('audio_codec', sa.String(length=60), nullable=False),
    sa.Column('audio_channels', sa.Integer(), nullable=False),
    sa.Column('audio_sample_rate', sa.Integer(), nullable=False),
    sa.Column('metadata_source', sa.String(length=40), nullable=False),
    sa.Column('frames_json', sa.JSON(), nullable=False),
    sa.Column('transcript_text', sa.Text(), nullable=False),
    sa.Column('transcript_segments_json', sa.JSON(), nullable=False),
    sa.Column('content_analysis_json', sa.JSON(), nullable=False),
    sa.Column('generated_metadata_json', sa.JSON(), nullable=False),
    sa.Column('analysis_status', sa.String(length=32), nullable=False),
    sa.Column('error_message', sa.Text(), nullable=True),
    sa.Column('is_demo_data', sa.Boolean(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('uploaded_media', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_uploaded_media_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_uploaded_media_user_id'), ['user_id'], unique=False)

    op.create_table('user_profiles',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('full_name', sa.String(length=150), nullable=False),
    sa.Column('company_name', sa.String(length=150), nullable=False),
    sa.Column('job_title', sa.String(length=120), nullable=False),
    sa.Column('avatar_url', sa.String(length=500), nullable=False),
    sa.Column('bio', sa.Text(), nullable=False),
    sa.Column('niche', sa.String(length=120), nullable=False),
    sa.Column('primary_goal', sa.String(length=150), nullable=False),
    sa.Column('onboarding_completed', sa.Boolean(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('user_profiles', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_user_profiles_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_user_profiles_user_id'), ['user_id'], unique=True)

    op.create_table('user_settings',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('default_tone', sa.String(length=40), nullable=False),
    sa.Column('default_currency', sa.String(length=10), nullable=False),
    sa.Column('preferred_llm_model', sa.String(length=80), nullable=False),
    sa.Column('email_notifications', sa.Boolean(), nullable=False),
    sa.Column('demo_mode_enabled', sa.Boolean(), nullable=False),
    sa.Column('benchmark_cpv', sa.Float(), nullable=False),
    sa.Column('benchmark_cpm', sa.Float(), nullable=False),
    sa.Column('benchmark_ctr', sa.Float(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('user_settings', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_user_settings_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_user_settings_user_id'), ['user_id'], unique=True)

    op.create_table('youtube_videos',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('youtube_video_id', sa.String(length=32), nullable=False),
    sa.Column('url', sa.String(length=500), nullable=False),
    sa.Column('title', sa.String(length=500), nullable=False),
    sa.Column('description', sa.Text(), nullable=False),
    sa.Column('channel_id', sa.String(length=128), nullable=False),
    sa.Column('channel_title', sa.String(length=255), nullable=False),
    sa.Column('thumbnail_url', sa.String(length=500), nullable=False),
    sa.Column('published_at', sa.DateTime(timezone=True), nullable=True),
    sa.Column('duration_iso', sa.String(length=40), nullable=False),
    sa.Column('view_count', sa.Integer(), nullable=False),
    sa.Column('like_count', sa.Integer(), nullable=False),
    sa.Column('comment_count', sa.Integer(), nullable=False),
    sa.Column('tags_json', sa.JSON(), nullable=False),
    sa.Column('category_id', sa.String(length=20), nullable=False),
    sa.Column('comments_disabled', sa.Boolean(), nullable=False),
    sa.Column('is_demo_data', sa.Boolean(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('youtube_videos', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_youtube_videos_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_youtube_videos_user_id'), ['user_id'], unique=False)
        batch_op.create_index(batch_op.f('ix_youtube_videos_youtube_video_id'), ['youtube_video_id'], unique=False)
        batch_op.create_index('ix_yt_videos_user_ytid', ['user_id', 'youtube_video_id'], unique=False)

    op.create_table('publishing_jobs',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('media_id', sa.String(length=36), nullable=False),
    sa.Column('channel_id', sa.String(length=36), nullable=True),
    sa.Column('status', sa.String(length=32), nullable=False),
    sa.Column('privacy_status', sa.String(length=20), nullable=False),
    sa.Column('scheduled_publish_at', sa.DateTime(timezone=True), nullable=True),
    sa.Column('title', sa.String(length=120), nullable=False),
    sa.Column('description', sa.Text(), nullable=False),
    sa.Column('tags_json', sa.JSON(), nullable=False),
    sa.Column('category_id', sa.String(length=20), nullable=False),
    sa.Column('pinned_comment', sa.Text(), nullable=False),
    sa.Column('upload_progress_pct', sa.Integer(), nullable=False),
    sa.Column('bytes_uploaded', sa.BigInteger(), nullable=False),
    sa.Column('youtube_video_id', sa.String(length=64), nullable=True),
    sa.Column('youtube_video_url', sa.String(length=300), nullable=True),
    sa.Column('user_confirmed', sa.Boolean(), nullable=False),
    sa.Column('confirmed_at', sa.DateTime(timezone=True), nullable=True),
    sa.Column('error_message', sa.Text(), nullable=True),
    sa.Column('api_response_json', sa.JSON(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['channel_id'], ['connected_youtube_channels.id'], ondelete='SET NULL'),
    sa.ForeignKeyConstraint(['media_id'], ['uploaded_media.id'], ondelete='CASCADE'),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('publishing_jobs', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_publishing_jobs_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_publishing_jobs_media_id'), ['media_id'], unique=False)
        batch_op.create_index(batch_op.f('ix_publishing_jobs_status'), ['status'], unique=False)
        batch_op.create_index(batch_op.f('ix_publishing_jobs_user_id'), ['user_id'], unique=False)

    op.create_table('video_analyses',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('video_id', sa.String(length=36), nullable=False),
    sa.Column('status', sa.String(length=32), nullable=False),
    sa.Column('progress_pct', sa.Integer(), nullable=False),
    sa.Column('status_message', sa.String(length=300), nullable=False),
    sa.Column('error_message', sa.Text(), nullable=True),
    sa.Column('requested_max_comments', sa.Integer(), nullable=False),
    sa.Column('collected_comments_count', sa.Integer(), nullable=False),
    sa.Column('analyzed_comments_count', sa.Integer(), nullable=False),
    sa.Column('positive_count', sa.Integer(), nullable=False),
    sa.Column('negative_count', sa.Integer(), nullable=False),
    sa.Column('neutral_count', sa.Integer(), nullable=False),
    sa.Column('positive_pct', sa.Float(), nullable=False),
    sa.Column('negative_pct', sa.Float(), nullable=False),
    sa.Column('neutral_pct', sa.Float(), nullable=False),
    sa.Column('emotion_distribution_json', sa.JSON(), nullable=False),
    sa.Column('topics_json', sa.JSON(), nullable=False),
    sa.Column('keywords_json', sa.JSON(), nullable=False),
    sa.Column('pain_points_json', sa.JSON(), nullable=False),
    sa.Column('complaints_json', sa.JSON(), nullable=False),
    sa.Column('feature_requests_json', sa.JSON(), nullable=False),
    sa.Column('faqs_json', sa.JSON(), nullable=False),
    sa.Column('buying_objections_json', sa.JSON(), nullable=False),
    sa.Column('suggestions_json', sa.JSON(), nullable=False),
    sa.Column('emerging_topics_json', sa.JSON(), nullable=False),
    sa.Column('sentiment_trends_json', sa.JSON(), nullable=False),
    sa.Column('is_demo_data', sa.Boolean(), nullable=False),
    sa.Column('ai_disclaimer', sa.Text(), nullable=False),
    sa.Column('completed_at', sa.DateTime(timezone=True), nullable=True),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.ForeignKeyConstraint(['video_id'], ['youtube_videos.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('video_analyses', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_video_analyses_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_video_analyses_status'), ['status'], unique=False)
        batch_op.create_index(batch_op.f('ix_video_analyses_user_id'), ['user_id'], unique=False)
        batch_op.create_index('ix_video_analyses_user_status', ['user_id', 'status'], unique=False)
        batch_op.create_index(batch_op.f('ix_video_analyses_video_id'), ['video_id'], unique=False)

    op.create_table('advertising_strategies',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('analysis_id', sa.String(length=36), nullable=True),
    sa.Column('media_id', sa.String(length=36), nullable=True),
    sa.Column('campaign_name', sa.String(length=200), nullable=False),
    sa.Column('video_context', sa.Text(), nullable=False),
    sa.Column('target_country', sa.String(length=100), nullable=False),
    sa.Column('target_audience', sa.String(length=300), nullable=False),
    sa.Column('industry_niche', sa.String(length=150), nullable=False),
    sa.Column('marketing_objective', sa.String(length=80), nullable=False),
    sa.Column('campaign_duration_days', sa.Integer(), nullable=False),
    sa.Column('available_budget', sa.Float(), nullable=False),
    sa.Column('currency', sa.String(length=10), nullable=False),
    sa.Column('recommended_objective', sa.String(length=150), nullable=False),
    sa.Column('audience_segments_json', sa.JSON(), nullable=False),
    sa.Column('geographic_targeting_json', sa.JSON(), nullable=False),
    sa.Column('audience_interests_json', sa.JSON(), nullable=False),
    sa.Column('campaign_type_and_format', sa.String(length=255), nullable=False),
    sa.Column('placement_strategy_json', sa.JSON(), nullable=False),
    sa.Column('suggested_daily_budget', sa.Float(), nullable=False),
    sa.Column('suggested_total_budget', sa.Float(), nullable=False),
    sa.Column('creative_recommendations_json', sa.JSON(), nullable=False),
    sa.Column('ab_testing_ideas_json', sa.JSON(), nullable=False),
    sa.Column('optimization_strategy_json', sa.JSON(), nullable=False),
    sa.Column('executive_report', sa.Text(), nullable=False),
    sa.Column('disclaimer', sa.Text(), nullable=False),
    sa.Column('is_demo_data', sa.Boolean(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['analysis_id'], ['video_analyses.id'], ondelete='SET NULL'),
    sa.ForeignKeyConstraint(['media_id'], ['uploaded_media.id'], ondelete='SET NULL'),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('advertising_strategies', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_advertising_strategies_analysis_id'), ['analysis_id'], unique=False)
        batch_op.create_index(batch_op.f('ix_advertising_strategies_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_advertising_strategies_user_id'), ['user_id'], unique=False)

    op.create_table('audience_insights',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('analysis_id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('interests_json', sa.JSON(), nullable=False),
    sa.Column('expectations_json', sa.JSON(), nullable=False),
    sa.Column('common_problems_json', sa.JSON(), nullable=False),
    sa.Column('unanswered_questions_json', sa.JSON(), nullable=False),
    sa.Column('agreement_reasons_json', sa.JSON(), nullable=False),
    sa.Column('disagreement_reasons_json', sa.JSON(), nullable=False),
    sa.Column('main_frustrations_json', sa.JSON(), nullable=False),
    sa.Column('content_gaps_json', sa.JSON(), nullable=False),
    sa.Column('product_opportunities_json', sa.JSON(), nullable=False),
    sa.Column('customer_objections_json', sa.JSON(), nullable=False),
    sa.Column('marketing_angles_json', sa.JSON(), nullable=False),
    sa.Column('top_10_questions_json', sa.JSON(), nullable=False),
    sa.Column('opportunity_score', sa.Float(), nullable=False),
    sa.Column('opportunity_score_breakdown_json', sa.JSON(), nullable=False),
    sa.Column('opportunity_formula_doc', sa.Text(), nullable=False),
    sa.Column('is_demo_data', sa.Boolean(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['analysis_id'], ['video_analyses.id'], ondelete='CASCADE'),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('audience_insights', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_audience_insights_analysis_id'), ['analysis_id'], unique=True)
        batch_op.create_index(batch_op.f('ix_audience_insights_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_audience_insights_user_id'), ['user_id'], unique=False)

    op.create_table('comments',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('analysis_id', sa.String(length=36), nullable=False),
    sa.Column('youtube_comment_id', sa.String(length=128), nullable=False),
    sa.Column('author_display_name', sa.String(length=200), nullable=False),
    sa.Column('text_original', sa.Text(), nullable=False),
    sa.Column('text_sanitized', sa.Text(), nullable=False),
    sa.Column('like_count', sa.Integer(), nullable=False),
    sa.Column('reply_count', sa.Integer(), nullable=False),
    sa.Column('published_at', sa.DateTime(timezone=True), nullable=True),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['analysis_id'], ['video_analyses.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('comments', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_comments_analysis_id'), ['analysis_id'], unique=False)
        batch_op.create_index('ix_comments_analysis_published', ['analysis_id', 'published_at'], unique=False)

    op.create_table('generated_content',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('analysis_id', sa.String(length=36), nullable=True),
    sa.Column('title', sa.String(length=255), nullable=False),
    sa.Column('tone', sa.String(length=40), nullable=False),
    sa.Column('status', sa.String(length=32), nullable=False),
    sa.Column('topic_brief', sa.Text(), nullable=False),
    sa.Column('youtube_content_json', sa.JSON(), nullable=False),
    sa.Column('seo_json', sa.JSON(), nullable=False),
    sa.Column('social_media_json', sa.JSON(), nullable=False),
    sa.Column('content_strategy_json', sa.JSON(), nullable=False),
    sa.Column('disclaimer', sa.Text(), nullable=False),
    sa.Column('is_demo_data', sa.Boolean(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['analysis_id'], ['video_analyses.id'], ondelete='SET NULL'),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('generated_content', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_generated_content_analysis_id'), ['analysis_id'], unique=False)
        batch_op.create_index(batch_op.f('ix_generated_content_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_generated_content_user_id'), ['user_id'], unique=False)

    op.create_table('budget_estimates',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('strategy_id', sa.String(length=36), nullable=True),
    sa.Column('tier', sa.String(length=32), nullable=False),
    sa.Column('currency', sa.String(length=10), nullable=False),
    sa.Column('campaign_duration_days', sa.Integer(), nullable=False),
    sa.Column('daily_budget', sa.Float(), nullable=False),
    sa.Column('total_budget', sa.Float(), nullable=False),
    sa.Column('assumed_cpv', sa.Float(), nullable=False),
    sa.Column('assumed_cpm', sa.Float(), nullable=False),
    sa.Column('assumed_ctr', sa.Float(), nullable=False),
    sa.Column('estimated_impressions', sa.Integer(), nullable=False),
    sa.Column('estimated_views', sa.Integer(), nullable=False),
    sa.Column('estimated_clicks', sa.Integer(), nullable=False),
    sa.Column('estimated_reach', sa.Integer(), nullable=False),
    sa.Column('assumptions_json', sa.JSON(), nullable=False),
    sa.Column('disclaimer', sa.Text(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['strategy_id'], ['advertising_strategies.id'], ondelete='CASCADE'),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('budget_estimates', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_budget_estimates_strategy_id'), ['strategy_id'], unique=False)
        batch_op.create_index(batch_op.f('ix_budget_estimates_user_id'), ['user_id'], unique=False)

    op.create_table('comment_sentiment_results',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('comment_id', sa.String(length=36), nullable=False),
    sa.Column('analysis_id', sa.String(length=36), nullable=False),
    sa.Column('sentiment', sa.String(length=20), nullable=False),
    sa.Column('confidence', sa.Float(), nullable=False),
    sa.Column('primary_emotion', sa.String(length=40), nullable=False),
    sa.Column('secondary_emotions_json', sa.JSON(), nullable=False),
    sa.Column('purchase_intent', sa.Boolean(), nullable=False),
    sa.Column('is_complaint', sa.Boolean(), nullable=False),
    sa.Column('is_feature_request', sa.Boolean(), nullable=False),
    sa.Column('is_question', sa.Boolean(), nullable=False),
    sa.Column('topics_json', sa.JSON(), nullable=False),
    sa.Column('keywords_json', sa.JSON(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['analysis_id'], ['video_analyses.id'], ondelete='CASCADE'),
    sa.ForeignKeyConstraint(['comment_id'], ['comments.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id'),
    sa.UniqueConstraint('comment_id')
    )
    with op.batch_alter_table('comment_sentiment_results', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_comment_sentiment_results_analysis_id'), ['analysis_id'], unique=False)
        batch_op.create_index(batch_op.f('ix_comment_sentiment_results_sentiment'), ['sentiment'], unique=False)
        batch_op.create_index('ix_csr_analysis_sentiment', ['analysis_id', 'sentiment'], unique=False)

    op.create_table('pdf_reports',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('analysis_id', sa.String(length=36), nullable=False),
    sa.Column('content_id', sa.String(length=36), nullable=True),
    sa.Column('strategy_id', sa.String(length=36), nullable=True),
    sa.Column('title', sa.String(length=255), nullable=False),
    sa.Column('file_path', sa.String(length=500), nullable=False),
    sa.Column('file_size_bytes', sa.BigInteger(), nullable=False),
    sa.Column('page_count', sa.Integer(), nullable=False),
    sa.Column('status', sa.String(length=32), nullable=False),
    sa.Column('version', sa.Integer(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['analysis_id'], ['video_analyses.id'], ondelete='CASCADE'),
    sa.ForeignKeyConstraint(['content_id'], ['generated_content.id'], ondelete='SET NULL'),
    sa.ForeignKeyConstraint(['strategy_id'], ['advertising_strategies.id'], ondelete='SET NULL'),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('pdf_reports', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_pdf_reports_analysis_id'), ['analysis_id'], unique=False)
        batch_op.create_index(batch_op.f('ix_pdf_reports_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_pdf_reports_user_id'), ['user_id'], unique=False)

    op.create_table('campaign_records',
    sa.Column('id', sa.String(length=36), nullable=False),
    sa.Column('user_id', sa.String(length=36), nullable=False),
    sa.Column('analysis_id', sa.String(length=36), nullable=True),
    sa.Column('content_id', sa.String(length=36), nullable=True),
    sa.Column('strategy_id', sa.String(length=36), nullable=True),
    sa.Column('publishing_job_id', sa.String(length=36), nullable=True),
    sa.Column('report_id', sa.String(length=36), nullable=True),
    sa.Column('name', sa.String(length=255), nullable=False),
    sa.Column('record_type', sa.String(length=40), nullable=False),
    sa.Column('status', sa.String(length=32), nullable=False),
    sa.Column('summary', sa.Text(), nullable=False),
    sa.Column('metadata_json', sa.JSON(), nullable=False),
    sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
    sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
    sa.ForeignKeyConstraint(['analysis_id'], ['video_analyses.id'], ondelete='SET NULL'),
    sa.ForeignKeyConstraint(['content_id'], ['generated_content.id'], ondelete='SET NULL'),
    sa.ForeignKeyConstraint(['publishing_job_id'], ['publishing_jobs.id'], ondelete='SET NULL'),
    sa.ForeignKeyConstraint(['report_id'], ['pdf_reports.id'], ondelete='SET NULL'),
    sa.ForeignKeyConstraint(['strategy_id'], ['advertising_strategies.id'], ondelete='SET NULL'),
    sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    sa.PrimaryKeyConstraint('id')
    )
    with op.batch_alter_table('campaign_records', schema=None) as batch_op:
        batch_op.create_index(batch_op.f('ix_campaign_records_created_at'), ['created_at'], unique=False)
        batch_op.create_index(batch_op.f('ix_campaign_records_record_type'), ['record_type'], unique=False)
        batch_op.create_index(batch_op.f('ix_campaign_records_user_id'), ['user_id'], unique=False)

    # ### end Alembic commands ###


def downgrade() -> None:
    # ### commands auto generated by Alembic - please adjust! ###
    with op.batch_alter_table('campaign_records', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_campaign_records_user_id'))
        batch_op.drop_index(batch_op.f('ix_campaign_records_record_type'))
        batch_op.drop_index(batch_op.f('ix_campaign_records_created_at'))

    op.drop_table('campaign_records')
    with op.batch_alter_table('pdf_reports', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_pdf_reports_user_id'))
        batch_op.drop_index(batch_op.f('ix_pdf_reports_created_at'))
        batch_op.drop_index(batch_op.f('ix_pdf_reports_analysis_id'))

    op.drop_table('pdf_reports')
    with op.batch_alter_table('comment_sentiment_results', schema=None) as batch_op:
        batch_op.drop_index('ix_csr_analysis_sentiment')
        batch_op.drop_index(batch_op.f('ix_comment_sentiment_results_sentiment'))
        batch_op.drop_index(batch_op.f('ix_comment_sentiment_results_analysis_id'))

    op.drop_table('comment_sentiment_results')
    with op.batch_alter_table('budget_estimates', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_budget_estimates_user_id'))
        batch_op.drop_index(batch_op.f('ix_budget_estimates_strategy_id'))

    op.drop_table('budget_estimates')
    with op.batch_alter_table('generated_content', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_generated_content_user_id'))
        batch_op.drop_index(batch_op.f('ix_generated_content_created_at'))
        batch_op.drop_index(batch_op.f('ix_generated_content_analysis_id'))

    op.drop_table('generated_content')
    with op.batch_alter_table('comments', schema=None) as batch_op:
        batch_op.drop_index('ix_comments_analysis_published')
        batch_op.drop_index(batch_op.f('ix_comments_analysis_id'))

    op.drop_table('comments')
    with op.batch_alter_table('audience_insights', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_audience_insights_user_id'))
        batch_op.drop_index(batch_op.f('ix_audience_insights_created_at'))
        batch_op.drop_index(batch_op.f('ix_audience_insights_analysis_id'))

    op.drop_table('audience_insights')
    with op.batch_alter_table('advertising_strategies', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_advertising_strategies_user_id'))
        batch_op.drop_index(batch_op.f('ix_advertising_strategies_created_at'))
        batch_op.drop_index(batch_op.f('ix_advertising_strategies_analysis_id'))

    op.drop_table('advertising_strategies')
    with op.batch_alter_table('video_analyses', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_video_analyses_video_id'))
        batch_op.drop_index('ix_video_analyses_user_status')
        batch_op.drop_index(batch_op.f('ix_video_analyses_user_id'))
        batch_op.drop_index(batch_op.f('ix_video_analyses_status'))
        batch_op.drop_index(batch_op.f('ix_video_analyses_created_at'))

    op.drop_table('video_analyses')
    with op.batch_alter_table('publishing_jobs', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_publishing_jobs_user_id'))
        batch_op.drop_index(batch_op.f('ix_publishing_jobs_status'))
        batch_op.drop_index(batch_op.f('ix_publishing_jobs_media_id'))
        batch_op.drop_index(batch_op.f('ix_publishing_jobs_created_at'))

    op.drop_table('publishing_jobs')
    with op.batch_alter_table('youtube_videos', schema=None) as batch_op:
        batch_op.drop_index('ix_yt_videos_user_ytid')
        batch_op.drop_index(batch_op.f('ix_youtube_videos_youtube_video_id'))
        batch_op.drop_index(batch_op.f('ix_youtube_videos_user_id'))
        batch_op.drop_index(batch_op.f('ix_youtube_videos_created_at'))

    op.drop_table('youtube_videos')
    with op.batch_alter_table('user_settings', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_user_settings_user_id'))
        batch_op.drop_index(batch_op.f('ix_user_settings_created_at'))

    op.drop_table('user_settings')
    with op.batch_alter_table('user_profiles', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_user_profiles_user_id'))
        batch_op.drop_index(batch_op.f('ix_user_profiles_created_at'))

    op.drop_table('user_profiles')
    with op.batch_alter_table('uploaded_media', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_uploaded_media_user_id'))
        batch_op.drop_index(batch_op.f('ix_uploaded_media_created_at'))

    op.drop_table('uploaded_media')
    with op.batch_alter_table('refresh_tokens', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_refresh_tokens_user_id'))
        batch_op.drop_index(batch_op.f('ix_refresh_tokens_token_hash'))

    op.drop_table('refresh_tokens')
    with op.batch_alter_table('connected_youtube_channels', schema=None) as batch_op:
        batch_op.drop_index('ix_connected_yt_user_channel')
        batch_op.drop_index(batch_op.f('ix_connected_youtube_channels_user_id'))
        batch_op.drop_index(batch_op.f('ix_connected_youtube_channels_created_at'))

    op.drop_table('connected_youtube_channels')
    with op.batch_alter_table('api_usage_logs', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_api_usage_logs_user_id'))
        batch_op.drop_index(batch_op.f('ix_api_usage_logs_provider'))
        batch_op.drop_index(batch_op.f('ix_api_usage_logs_created_at'))

    op.drop_table('api_usage_logs')
    with op.batch_alter_table('users', schema=None) as batch_op:
        batch_op.drop_index(batch_op.f('ix_users_email'))
        batch_op.drop_index(batch_op.f('ix_users_created_at'))

    op.drop_table('users')
    # ### end Alembic commands ###
