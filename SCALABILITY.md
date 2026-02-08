# 🌐 Scalability & Architecture Document

CivicLens++ is built to scale from serving hundreds of local users to supporting millions of citizens across the nation. This document outlines our architectural decisions for high availability, fault tolerance, and performant data delivery.

## 🏗️ High-Level System Architecture

### Frontend (Edge)
- **Deployment**: Vercel Edge Network
- **Strategy**: Incremental Static Regeneration (ISR) ensures high performance for static pages while allowing dynamic updates.
- **CDN**: Global content delivery for assets (JS, CSS, Images).

### Backend (Serverless Microservices)
We follow a microservices pattern to decouple concerns and scale independently.

1.  **Eligibility Service**: Rules engine (Income/Age/Location logic). Scale horizontally based on query load.
2.  **Notification Service**: Async job queue (Kafka/SQS) for email/SMS deadlines.
3.  **Data Integrity Service**: Version control for scheme data. Handles rollbacks and diff-based updates.
4.  **Localization Service**: Dynamic translation layer with caching.

### Database Strategy
- **Primary**: PostgreSQL (Supabase) for structured data (Users, Reports).
- **Read Replicas**: Distributed read replicas for high-traffic scheme queries.
- **Cache Layer**: Redis (Upstash) for frequent queries (e.g., "Trending Schemes").

## 📈 Handling Scale (10M+ Users)

### Database Sharding & Partitioning
- **Sharding Key**: `region_id` (State/District).
- **Rationale**: Most queries are location-specific. Sharding by region allows us to distribute load effectively.

### Caching Strategy
1.  **Browser Cache**: `Cache-Control: public, max-age=3600` for static assets.
2.  **CDN Cache**: Edge caching for API responses.
3.  **Application Cache**: React Query / SWR for client-side state management.

### Rate Limiting & Security
- **Algorithm**: Token Bucket implementation at API Gateway level.
- **DDoS Protection**: Cloudflare WAF integration.

## 🛡️ Disaster Recovery
- **RPO (Recovery Point Objective)**: < 5 minutes (via WAL archiving).
- **RTO (Recovery Time Objective)**: < 15 minutes (via Automated Failover).
- **Backup**: Daily automated snapshots to S3 (Glacier) for long-term retention.

## 🧪 Testing & Reliability
- **Load Testing**: k6 scripts simulating 50k concurrent users.
- **Chaos Engineering**: Randomly taking down services in staging to test resilience.
- **Canary Deployments**: Incrementally rolling out new features to 5% of users first.
