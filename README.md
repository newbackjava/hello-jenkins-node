# hello-jenkins-node

Node.js(Express) + Jest + Jenkins 파이프라인 예제입니다.

## 빠른 시작
```bash
npm ci
npm test
npm start
```

## Jenkins 사용
- `Jenkinsfile`: Docker agent(`node:20-alpine`)로 테스트
- `Jenkinsfile.nodejs`: NodeJS 플러그인 사용
- `Jenkinsfile.cd`: 테스트 → Docker 빌드/푸시 → 원격 배포

## 배포 전 교체값
- `YOUR_DH_ID` → Docker Hub 사용자명
- `EC2_PUBLIC_IP_OR_DNS` / `DEPLOY_USER` → 실제 서버 정보
- Jenkins Credentials ID: `dockerhub-username`, `dockerhub-token`, `ec2-ssh-key`
