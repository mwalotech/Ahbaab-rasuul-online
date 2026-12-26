package app.ahbaab;

import android.app.Activity;
import android.app.DownloadManager;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.*;
import android.widget.FrameLayout;
import android.widget.Toast;

public class MainActivity extends Activity {
  static final String HOST = "ahbaab-rasuul-online.vercel.app";
  static final String HOME = "https://" + HOST + "/";
  WebView web;
  FrameLayout root;
  View full;
  WebChromeClient.CustomViewCallback fullDone;
  ValueCallback<Uri[]> files;

  protected void onCreate(Bundle state) {
    super.onCreate(state);
    root = new FrameLayout(this);
    web = new WebView(this);
    root.addView(web);
    setContentView(root);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setUserAgentString(s.getUserAgentString() + " AhbaabApp");
    web.setWebViewClient(new WebViewClient() {
      public boolean shouldOverrideUrlLoading(WebView v, String url) {
        if (HOST.equals(Uri.parse(url).getHost())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { }
        return true;
      }
      public void onReceivedError(WebView v, int code, String text, String url) {
        if (url.startsWith(HOME)) v.loadData("<h3 style='font-family:sans-serif;text-align:center;margin-top:40%'>Hakuna internet.<br><a href='" + HOME + "'>Jaribu tena</a></h3>", "text/html; charset=utf-8", null);
      }
    });
    web.setWebChromeClient(new WebChromeClient() {
      public void onShowCustomView(View view, CustomViewCallback done) {
        full = view;
        fullDone = done;
        root.addView(view, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.setVisibility(View.GONE);
      }
      public void onHideCustomView() {
        if (full == null) return;
        root.removeView(full);
        full = null;
        web.setVisibility(View.VISIBLE);
        fullDone.onCustomViewHidden();
      }
      public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> callback, FileChooserParams params) {
        if (files != null) files.onReceiveValue(null);
        files = callback;
        try { startActivityForResult(params.createIntent(), 1); } catch (Exception e) { files = null; return false; }
        return true;
      }
    });
    web.setDownloadListener(new DownloadListener() {
      public void onDownloadStart(String url, String agent, String disposition, String type, long size) {
        if (!url.startsWith("http")) return;
        if (Build.VERSION.SDK_INT < 29 && checkSelfPermission("android.permission.WRITE_EXTERNAL_STORAGE") != 0) {
          requestPermissions(new String[] { "android.permission.WRITE_EXTERNAL_STORAGE" }, 2);
          return;
        }
        String name = URLUtil.guessFileName(url, disposition, type);
        DownloadManager.Request r = new DownloadManager.Request(Uri.parse(url));
        r.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
        r.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, name);
        ((DownloadManager) getSystemService(DOWNLOAD_SERVICE)).enqueue(r);
        Toast.makeText(MainActivity.this, "Inapakua " + name, Toast.LENGTH_SHORT).show();
      }
    });
    web.loadUrl(HOME);
  }

  protected void onActivityResult(int request, int result, Intent data) {
    if (request == 1 && files != null) {
      files.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
      files = null;
    }
  }

  public void onBackPressed() {
    if (full != null) { root.removeView(full); full = null; web.setVisibility(View.VISIBLE); fullDone.onCustomViewHidden(); }
    else if (web.canGoBack()) web.goBack();
    else super.onBackPressed();
  }
}
