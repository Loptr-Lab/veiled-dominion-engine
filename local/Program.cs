#nullable enable
var builder = WebApplication.CreateBuilder(args);
builder.WebHost.UseUrls("http://127.0.0.1:5184");
builder.WebHost.ConfigureKestrel(options => options.Limits.MaxRequestBodySize = 4 * 1024 * 1024);
var app = builder.Build();
app.Use(async (ctx, next) =>
{
    if (ctx.Request.Host.Host != "127.0.0.1") { ctx.Response.StatusCode = 400; return; }
    ctx.Response.Headers.ContentSecurityPolicy = "default-src 'self'; frame-ancestors 'none'";
    await next();
});
app.UseDefaultFiles();
app.UseStaticFiles();
app.MapPost("/table", (Replay input) =>
{
    if (input?.History == null || input.History.Length > 2048) return Results.BadRequest();
    var match = new Table(input.Right);
    if (input.History.Any(m => m == null || !match.Play(m))) return Results.BadRequest();
    return Results.Json(match.View(input));
});
app.MapGet("/lesson-state", IResult (HttpRequest request) =>
{
    if (!request.Query.TryGetValue("choice", out var choices)) return Results.Json(FirstLesson.Start());
    if (choices.Count != 1 || choices[0] is not string choice) return Results.BadRequest();
    var result = FirstLesson.Result(choice);
    return result == null ? Results.BadRequest() : Results.Json(result);
});
app.Run();
record PlayerIntent(int From, int To, bool Spend = false);
record Replay(bool Right, PlayerIntent[] History, bool PreviewSpend = false);
