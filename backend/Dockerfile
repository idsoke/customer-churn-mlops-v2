FROM python:3.14-slim

WORKDIR /app

# The API dependencies are listed once, in pyproject.toml
COPY pyproject.toml .
RUN python -c "import tomllib; print('\n'.join(tomllib.load(open('pyproject.toml', 'rb'))['project']['dependencies']))" > requirements.txt \
    && pip install --no-cache-dir -r requirements.txt

COPY api/ api/
COPY src/ src/
# The model files are tracked by DVC: run `dvc pull` before building
COPY models/ models/
COPY metrics.json .

# Image versioning: CI passes the version tag and the commit the image is built from
ARG VERSION=dev
ARG REVISION=unknown
LABEL org.opencontainers.image.title="customer-churn-api" \
      org.opencontainers.image.source="https://github.com/idsoke/customer-churn-mlops-v2" \
      org.opencontainers.image.version="${VERSION}" \
      org.opencontainers.image.revision="${REVISION}"

EXPOSE 7860

CMD ["uvicorn", "api.main:app", "--host", "0.0.0.0", "--port", "7860"]
