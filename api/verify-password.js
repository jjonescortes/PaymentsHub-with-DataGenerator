export default function handler(req, res) {
    // Add these lines temporarily for debugging
    console.log('Received password:', req.body.password)
    console.log('Expected password:', process.env.SECRET_PASSWORD)
    console.log('Match?', req.body.password === process.env.SECRET_PASSWORD)

    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'POST')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

    if (req.method === 'OPTIONS') {
        return res.status(200).end()
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' })
    }

    const { password } = req.body

    if (password === process.env.SECRET_PASSWORD) {
        return res.status(200).json({ success: true })
    }

    return res.status(401).json({ success: false, error: 'Invalid password' })
}