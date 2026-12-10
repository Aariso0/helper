package com.example.helper.examsresults

import com.example.helper.coredata.entity.ExamSubject
import com.example.helper.examsresults.viewmodel.ExamResultViewModel
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class SubjectEditTest {

    private fun subject(
        name: String = "Math",
        maxMarks: Int = 100,
        passMarks: Int = 35,
        title: String? = "SHRI",
        teacherName: String? = "R. Verma",
        teacherDesignation: String? = "PGT",
        employeeType: String? = "Regular",
    ) = ExamSubject(
        id = "sub-1",
        examId = "exam-1",
        name = name,
        maxMarks = maxMarks,
        passMarks = passMarks,
        sortOrder = 2,
        title = title,
        teacherName = teacherName,
        teacherDesignation = teacherDesignation,
        employeeType = employeeType,
    )

    @Test
    fun `renames subject and trims whitespace while preserving identity`() {
        val edited = subject(name = "  Mathematics  ", teacherName = "  A. Sharma  ")

        val result = ExamResultViewModel.buildUpdatedSubject(edited, "80", "30")

        assertEquals("sub-1", result?.id)
        assertEquals("exam-1", result?.examId)
        assertEquals(2, result?.sortOrder)
        assertEquals("Mathematics", result?.name)
        assertEquals(80, result?.maxMarks)
        assertEquals(30, result?.passMarks)
        assertEquals("A. Sharma", result?.teacherName)
    }

    @Test
    fun `rejects blank subject name`() {
        val result = ExamResultViewModel.buildUpdatedSubject(subject(name = "   "), "100", "35")

        assertNull(result)
    }

    @Test
    fun `normalizes blank teacher fields to null and clamps pass marks`() {
        val edited = subject(
            name = "Science",
            title = "  ",
            teacherName = "",
            teacherDesignation = "   ",
            employeeType = "",
        )

        val result = ExamResultViewModel.buildUpdatedSubject(edited, "50", "80")

        assertEquals("Science", result?.name)
        assertEquals(50, result?.maxMarks)
        assertEquals(50, result?.passMarks)
        assertNull(result?.title)
        assertNull(result?.teacherName)
        assertNull(result?.teacherDesignation)
        assertNull(result?.employeeType)
    }

    @Test
    fun `rejects non-positive max marks`() {
        assertNull(ExamResultViewModel.buildUpdatedSubject(subject(), "0", "0"))
        assertNull(ExamResultViewModel.buildUpdatedSubject(subject(), "abc", "10"))
    }
}
