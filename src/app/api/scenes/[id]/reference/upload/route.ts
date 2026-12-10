import { uploadLocalReference } from '@/services/local-reference-upload'

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
    return uploadLocalReference(req, 'scene', (await params).id)
}
