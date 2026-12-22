terraform {
  required_version = ">= 1.5.0"
}

resource "aws_s3_bucket" "training" {
  bucket_prefix = "secure-pipeline-training-"
}

resource "aws_s3_bucket_public_access_block" "training" {
  bucket = aws_s3_bucket.training.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}
