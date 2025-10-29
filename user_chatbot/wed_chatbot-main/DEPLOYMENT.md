# 🚀 Deployment Guide

Complete guide to deploy your wedding chatbot to production.

## Backend Deployment Options

### Option 1: Deploy to Heroku

1. **Install Heroku CLI**:
   ```bash
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Create Heroku app**:
   ```bash
   cd backend
   heroku create your-wedding-chatbot-api
   ```

3. **Add Procfile**:
   ```bash
   echo "web: python app.py" > Procfile
   ```

4. **Set environment variables**:
   ```bash
   heroku config:set GROQ_API_KEY=your_key_here
   heroku config:set MONGO_URI=your_mongodb_uri
   heroku config:set DB_NAME=wedding_db
   heroku config:set COLLECTION_NAME=vendors
   ```

5. **Deploy**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

### Option 2: Deploy to Railway

1. **Go to https://railway.app**
2. Sign up and create new project
3. Connect your GitHub repository
4. Add environment variables in Railway dashboard
5. Deploy automatically on push

### Option 3: Deploy to AWS EC2

1. **Launch EC2 instance** (Ubuntu 22.04)

2. **SSH into instance**:
   ```bash
   ssh -i your-key.pem ubuntu@your-instance-ip
   ```

3. **Install dependencies**:
   ```bash
   sudo apt update
   sudo apt install python3-pip python3-venv nginx
   ```

4. **Clone repository**:
   ```bash
   git clone your-repo-url
   cd windsurf-project/backend
   ```

5. **Set up virtual environment**:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```

6. **Create .env file**:
   ```bash
   nano .env
   # Add your environment variables
   ```

7. **Set up systemd service**:
   ```bash
   sudo nano /etc/systemd/system/wedding-chatbot.service
   ```
   
   Add:
   ```ini
   [Unit]
   Description=Wedding Chatbot API
   After=network.target

   [Service]
   User=ubuntu
   WorkingDirectory=/home/ubuntu/windsurf-project/backend
   Environment="PATH=/home/ubuntu/windsurf-project/backend/venv/bin"
   ExecStart=/home/ubuntu/windsurf-project/backend/venv/bin/python app.py

   [Install]
   WantedBy=multi-user.target
   ```

8. **Start service**:
   ```bash
   sudo systemctl start wedding-chatbot
   sudo systemctl enable wedding-chatbot
   ```

9. **Configure Nginx**:
   ```bash
   sudo nano /etc/nginx/sites-available/wedding-chatbot
   ```
   
   Add:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:5000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

10. **Enable site**:
    ```bash
    sudo ln -s /etc/nginx/sites-available/wedding-chatbot /etc/nginx/sites-enabled/
    sudo systemctl restart nginx
    ```

### Option 4: Deploy with Docker

1. **Create Dockerfile** in backend directory:
   ```dockerfile
   FROM python:3.9-slim

   WORKDIR /app

   COPY requirements.txt .
   RUN pip install --no-cache-dir -r requirements.txt

   COPY . .

   EXPOSE 5000

   CMD ["python", "app.py"]
   ```

2. **Build image**:
   ```bash
   docker build -t wedding-chatbot-api .
   ```

3. **Run container**:
   ```bash
   docker run -d -p 5000:5000 \
     -e GROQ_API_KEY=your_key \
     -e MONGO_URI=your_mongo_uri \
     -e DB_NAME=wedding_db \
     -e COLLECTION_NAME=vendors \
     wedding-chatbot-api
   ```

4. **Deploy to Docker Hub**:
   ```bash
   docker tag wedding-chatbot-api your-username/wedding-chatbot-api
   docker push your-username/wedding-chatbot-api
   ```

## Frontend Deployment Options

### Option 1: Deploy Widget to Vercel

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Build widget**:
   ```bash
   cd chatbot-widget
   npm run build
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Update apiUrl** in your React app to point to production backend

### Option 2: Deploy to Netlify

1. **Build widget**:
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

### Option 3: Host on CDN

1. **Build widget**:
   ```bash
   npm run build
   ```

2. **Upload dist folder** to:
   - AWS S3 + CloudFront
   - Google Cloud Storage
   - Azure Blob Storage

3. **Include in your website**:
   ```html
   <script src="https://your-cdn.com/chatbot-widget.js"></script>
   <div id="wedding-chatbot" data-api-url="https://your-api.com"></div>
   ```

## MongoDB Deployment

### Option 1: MongoDB Atlas (Recommended)

1. **Create cluster** at https://www.mongodb.com/cloud/atlas
2. **Get connection string**
3. **Whitelist IP addresses** (or allow from anywhere for testing)
4. **Update MONGO_URI** in your backend .env

### Option 2: Self-hosted MongoDB

1. **Install MongoDB** on your server
2. **Configure authentication**
3. **Set up firewall rules**
4. **Update connection string**

## Environment Variables for Production

Create a `.env.production` file:

```bash
# MongoDB
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/
DB_NAME=wedding_db
COLLECTION_NAME=vendors

# Groq
GROQ_API_KEY=your_production_key
GROQ_MODEL=mixtral-8x7b-32768

# Flask
FLASK_HOST=0.0.0.0
FLASK_PORT=5000
FLASK_DEBUG=False

# RAG Settings
CHUNK_SIZE=500
CHUNK_OVERLAP=50
RETRIEVAL_K=5
LLM_TEMPERATURE=0.3
```

## Security Checklist

- [ ] Set `FLASK_DEBUG=False` in production
- [ ] Use HTTPS for all connections
- [ ] Store API keys in environment variables, never in code
- [ ] Enable MongoDB authentication
- [ ] Set up CORS properly (whitelist specific domains)
- [ ] Use rate limiting on API endpoints
- [ ] Keep dependencies updated
- [ ] Monitor API usage and costs
- [ ] Set up logging and error tracking
- [ ] Regular backups of MongoDB data

## Performance Optimization

### Backend
- Use gunicorn instead of Flask dev server:
  ```bash
  pip install gunicorn
  gunicorn -w 4 -b 0.0.0.0:5000 app:app
  ```
- Cache FAISS vector store
- Use Redis for session management
- Enable gzip compression

### Frontend
- Minify JavaScript and CSS
- Use CDN for static assets
- Implement lazy loading
- Enable browser caching

## Monitoring

### Backend Monitoring
```python
# Add to app.py
from flask import request
import logging

logging.basicConfig(level=logging.INFO)

@app.before_request
def log_request():
    logging.info(f"{request.method} {request.path}")
```

### Error Tracking
- Use Sentry for error tracking
- Set up CloudWatch (AWS) or equivalent
- Monitor API response times

## Scaling

### Horizontal Scaling
- Deploy multiple backend instances
- Use load balancer (Nginx, AWS ELB)
- Implement session persistence

### Database Scaling
- Use MongoDB replica sets
- Enable sharding for large datasets
- Implement caching layer (Redis)

## Cost Optimization

1. **Groq API**: Monitor token usage
2. **MongoDB Atlas**: Use M0 free tier for testing
3. **Hosting**: Start with smallest instance, scale as needed
4. **CDN**: Use free tiers (Cloudflare, Netlify)

## Testing Production

```bash
# Test backend health
curl https://your-api.com/api/health

# Test chat endpoint
curl -X POST https://your-api.com/api/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "test", "session_id": "test"}'

# Load testing
ab -n 1000 -c 10 https://your-api.com/api/health
```

## Rollback Plan

1. Keep previous version tagged in git
2. Have database backup ready
3. Document rollback steps
4. Test rollback in staging first

## Support

For deployment issues:
1. Check logs: `heroku logs --tail` or `journalctl -u wedding-chatbot`
2. Verify environment variables
3. Test MongoDB connection
4. Check Groq API status
5. Review firewall/security group settings
