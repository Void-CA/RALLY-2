import React from 'react'

type Member = {
  id: number
  name: string
  role: string
  bio?: string
  avatar?: string
  twitter?: string
  linkedin?: string
}

const TEAM: Member[] = [
  { id: 1, name: 'Ana Gómez', role: 'Product Manager', bio: 'Leads product strategy and user research.', avatar: '/assets/avatars/ana.jpg', linkedin: '#' },
  { id: 2, name: 'Carlos Ruiz', role: 'Frontend Engineer', bio: 'Builds delightful user interfaces.', avatar: '/assets/avatars/carlos.jpg', twitter: '#' },
  { id: 3, name: 'María López', role: 'Backend Engineer', bio: 'Designs scalable services and APIs.', avatar: '/assets/avatars/maria.jpg', linkedin: '#' },
  { id: 4, name: 'Diego Fernández', role: 'UX Designer', bio: 'Designs interfaces and prototypes.', avatar: '/assets/avatars/diego.jpg', twitter: '#' },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-slate-900">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-semibold">Meet the Team</h1>
          <p className="mt-2 text-slate-600">We build fast, reliable and delightful products. Get to know the people behind the work.</p>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="text-lg font-medium text-slate-700 mb-6">Our people</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map(member => (
            <article key={member.id} className="bg-white rounded-2xl p-4 flex gap-4 items-start shadow-shad-sm hover:shadow-shad-md transition-shadow" aria-labelledby={`member-${member.id}-name`}>
              <div className="flex-shrink-0">
                {member.avatar ? (
                  <img src={member.avatar} alt={`${member.name} avatar`} className="w-16 h-16 rounded-full object-cover" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-semibold">{member.name.split(' ').map(n=>n[0]).join('')}</div>
                )}
              </div>
              <div>
                <h3 id={`member-${member.id}-name`} className="text-sm font-semibold">{member.name}</h3>
                <p className="text-xs text-slate-500">{member.role}</p>
                {member.bio && <p className="mt-2 text-sm text-slate-600">{member.bio}</p>}
                <div className="mt-3 flex gap-3">
                  {member.twitter && <a href={member.twitter} className="text-sm text-sky-600 hover:underline">Twitter</a>}
                  {member.linkedin && <a href={member.linkedin} className="text-sm text-sky-600 hover:underline">LinkedIn</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-slate-50 to-white border-t">
        <div className="max-w-5xl mx-auto px-6 py-12 text-center">
          <h2 className="text-xl font-semibold">Want to talk?</h2>
          <p className="mt-2 text-slate-600">We're open to new projects and collaborations. Reach out and we'll get back to you.</p>
          <a className="inline-block mt-4 bg-slate-900 text-white px-5 py-2 rounded-lg shadow-sm hover:shadow-md" href="mailto:hello@example.com">Contact us</a>
        </div>
      </section>
    </main>
  )
}
