variable "aws_region" {
  description = "AWS region to deploy resources in"
  default     = "us-west-1"
}

variable "instance_type" {
  description = "EC2 instance type"
  default     = "t2.micro"
}

variable "key_name" {
  description = "Keypair Name"
  default     = "your-key-pair-name" # Replace with your actual key pair name
}
