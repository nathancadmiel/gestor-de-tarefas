"use client"

import styles from './page.module.css'
import { useState } from 'react'

import Button from "@/components/Button"
import Task from '@/components/Task'

export default function Tasks() {
    const [modalIsOpen, setModalIsOpen] = useState (false)

    return (
        <>
            {modalIsOpen && (
                <div className={styles.modal}>
                    <div className={styles.modalContent}>
                        <header>
                            <h2>Nova tarefa</h2>
                            <Button
                                size='sm'
                                variant='primary'
                                onClick={() => setModalIsOpen(false)}
                            >X
                            </Button>
                        </header>

                        <form className={styles.form}>
                            <input type="text" placeholder='Título'/>

                            <div>
                                <select name="" id="">
                                    <option value="">Sem prioridade</
                                    option>
                                    <option value="">Baixa prioridade</
                                    option>
                                    <option value="">Média prioridade</
                                    option>
                                    <option value="">Alta prioridade</
                                    option>
                                </select>

                                <input type="date" name="" id="" />

                            </div>

                            <textarea name="" id=""
                            placeholder='Descrição'></textarea>

                            <Button
                                size='lg'
                                variant='primary'
                            > 
                                Adicionar
                            </Button>

                        </form>

                    </div>
                </div>
            )}

            <div className={styles.container}>
                <p>Bem-vindo, usuário</p>

                <header className={styles.header}>
                    <h1>Tarefas</h1>
                    <Button
                        size='md'
                        variant="secondary"
                        onClick={() => setModalIsOpen(true)}
                    >
                        + Nova tarefa
                    </Button>
                </header>

                <main className={styles.main}>
                    <Task 
                        title='Título 01'
                        deadline={new Date('2026-12-08')}
                        description='Implementar a funcionalidade de criação e exclusão de tarefas, garantindo que os níveis de prioridade e os prazos sejam exibidos corretamente na interface e que o layout permaneça alinhado mesmo com textos mais extensos.'
                        priority='low'
                    
                    />
                </main>
            </div>
        </>

    )
}