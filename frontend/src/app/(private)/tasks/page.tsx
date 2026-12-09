"use client"

import styles from './page.module.css'
import { SubmitEvent, useState } from 'react'

import Button from "@/components/Button"
import Task from '@/components/Task'
import Priority from '@/components/Priority'
import PrivateRoute from '@/components/PrivateRoute'

interface Task {
    id: number;
    title: string;
    description: string;
    priority?: 'low' | 'medium' | 'high' | 'finished' | null;
    deadline?: Date | null;
}

type PriorityType = 'low' | 'medium' | 'high' | 'finished' | null;

export default function Tasks() {
    const [modalIsOpen, setModalIsOpen] = useState(false)
    const [idCounter, setIdCounter] = useState(0)
    const [tasks, setTasks] = useState([] as Task[])
    const [newTask, setNewTask] = useState(
        {
        title: '',
        description: '',
        priority: null,
        deadline: null
    } as Task);

    function handleAddNewTask(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        setNewTask({
            ...newTask,
            id: idCounter
        }) 
        setIdCounter(idCounter +1)
        setNewTask({
            id: idCounter,
            title: '',
            description: '',
            priority: null,
            deadline: null
        })
        setTasks([...tasks, newTask])
        setModalIsOpen(false)
    }

    function handleDeleteTask (id: number) {
        setTasks(tasks.filter((task) => task.id != id))
    }




    return (
        <PrivateRoute>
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

                        <form 
                            onSubmit={(e) => handleAddNewTask(e)}
                            className={styles.form}
                            >
                            <input 
                                type="text" 
                                placeholder='Título' 
                                onChange={(e) => setNewTask({
                                    ...newTask,
                                    title: e.target.value 

                                })}
                            />

                            <div>
                                <select 
                                        value={newTask.priority || 'no'}
                                        onChange={(e) => 
                                            setNewTask({
                                                ...newTask,
                                                priority: (e.target.value == 'no' ? 
                                                null : e.target.value) as PriorityType
                                        })
                                    }
                                
                                >
                                    <option value="no">Sem prioridade</option>
                                    <option value="low">
                                        <Priority type='low' />
                                    </option>
                                    <option value="medium">
                                        <Priority type='medium' />
                                    </option>
                                    <option value="high">
                                        <Priority type='high' />
                                    </option>
                                </select>

                                <input 
                                    type="date" 
                                    onChange={(e) => 
                                        setNewTask({
                                            ...newTask,
                                            deadline: e.target.value ? new Date(e.target.value) : null
                                    })}

                                />

                            </div>

                            <textarea
                                placeholder='Descrição'
                                onChange={(e) => 
                                setNewTask({
                                    ...newTask,
                                    description: e.target.value
                                })}
                                />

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

                    {tasks.map((task) =>  {
                        return(
                            <Task
                                key={task.id}
                                title={task.title}
                                description={task.description}
                                {...task.priority && {priority: task.priority}}
                                {...task.deadline && {deadline: task.deadline}}
                                onDelete={() => handleDeleteTask(task.id)}
                            />
                        )
                    })}
                </main>
            </div>
        </PrivateRoute>

    )
}