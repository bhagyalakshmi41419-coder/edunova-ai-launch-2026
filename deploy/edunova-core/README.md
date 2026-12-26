# EduNova Core — private GPU model server

This folder prepares the first self-hosted chat engine for EduNova. It uses **Qwen3.5-4B** served by **SGLang** with an OpenAI-compatible streaming API.

- Model: https://huggingface.co/Qwen/Qwen3.5-4B
- Model licence shown on the model card: Apache-2.0.
- Serving framework: https://docs.sglang.ai/
- Model ID exposed to EduNova: `edunova-core`
- Private local endpoint: `http://127.0.0.1:8000/v1/chat/completions`

## Hardware and hosting

Run this on a Linux host with a supported NVIDIA GPU and working NVIDIA Container Toolkit. The 4B model is a compact starting point, not a guarantee of a particular speed. GPU memory must cover model weights, runtime overhead and the KV cache; choose a host only after checking the model's current memory needs and testing the exact GPU. A 24 GB GPU is a reasonable starting target for evaluation, not a guaranteed production sizing.

The compose file uses a 16K context limit to keep the initial deployment's memory use controlled. Raise it only after testing available VRAM and concurrency. Keep the model warm and avoid sleeping/scale-to-zero for lower first-token latency.

## Start the model server

1. Install Docker Engine and NVIDIA Container Toolkit on the GPU host.
2. Create a strong, unique key in the host's secret manager or shell environment. Do not commit it or paste it into chat:
   `export SGLANG_API_KEY='your-long-random-secret'`
3. From this directory, start the server:
   `docker compose up -d`
4. Watch startup:
   `docker compose logs -f edunova-core`
   The first start downloads model weights and can take time.
5. Test locally:
   `curl -s http://127.0.0.1:8000/health`
   `curl -s http://127.0.0.1:8000/v1/models -H "Authorization: Bearer $SGLANG_API_KEY"`

Do not expose port 8000 directly to the public internet. It is bound to localhost intentionally. Put a TLS-enabled reverse proxy or private authenticated tunnel in front of it, restrict ingress to the EduNova Worker, and confirm that the public HTTPS endpoint requires the same bearer key.

## Connect the Cloudflare Worker

In the Cloudflare Worker settings for `edunova-ai-launch-2026`, add:

- Variable `EDUNOVA_INFERENCE_URL`: `https://YOUR-SECURE-MODEL-HOST/v1/chat/completions`
- Variable `EDUNOVA_MODEL`: `edunova-core`
- Secret `EDUNOVA_INFERENCE_KEY`: the exact same value as `SGLANG_API_KEY`

Never put either key in frontend JavaScript, GitHub, a public issue, or a message. The browser continues to call only `/api/chat`.

## Speed settings

The Worker requests streaming output and sets Qwen3.5's `chat_template_kwargs.enable_thinking=false` for direct, non-thinking replies. It also uses a moderate token cap. These reduce avoidable generation time; actual latency depends on the GPU, host network, model runtime, prompt length and concurrent users.

Start with one GPU and low concurrency. Run real prompt tests and load tests before announcing performance or allowing unrestricted public traffic. Add request limits, abuse protection, monitoring and a privacy notice before broad launch.

## Launch checklist

- [ ] GPU host provisioned and owner-approved
- [ ] SGLang container starts successfully
- [ ] Local health and authenticated model-list checks pass
- [ ] HTTPS endpoint configured with bearer authentication
- [ ] Cloudflare Worker variables and secret set
- [ ] `/api/health` reports `edunova_self_hosted`
- [ ] Test study, coding, maths and Kannada/English prompts
- [ ] Test streaming, failures, rate limits and concurrent users

A Git commit does not provision the GPU or make the model live. The model is self-hosted only after the server is running and the Worker is connected and tested.
