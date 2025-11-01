function refinePrompt() {
  const input = document.getElementById("userPrompt").value.trim();
  if (!input) {
    alert("Please enter a prompt.");
    return;
  }

  document.getElementById("originalPrompt").textContent = input;

  // Simple refinement logic (can be replaced with API call)
  const refined = `Refined Prompt: Please write a detailed and engaging response to the following request: "${input}". Include relevant context, examples, and use a clear, structured format.`;

  document.getElementById("refinedPrompt").textContent = refined;
}
