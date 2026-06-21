export interface Section {
  id: number
  key: string
  title: string
  body: string
  updated_at: string
}

export interface Token {
  access_token: string
  token_type: string
}
