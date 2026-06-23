<?php
function neonat_audit_theme_scripts() {
    // Styles
    wp_enqueue_style('neonat-audit-style', get_stylesheet_uri());
    wp_enqueue_style('font-awesome', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap', array(), null);

    // External Scripts
    wp_enqueue_script('tailwind', 'https://cdn.tailwindcss.com', array(), null, false);
    wp_enqueue_script('react', 'https://unpkg.com/react@18/umd/react.production.min.js', array(), null, false);
    wp_enqueue_script('react-dom', 'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js', array('react'), null, false);
    wp_enqueue_script('babel', 'https://unpkg.com/@babel/standalone/babel.min.js', array(), null, false);
    wp_enqueue_script('jspdf', 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', array(), null, false);
    wp_enqueue_script('jspdf-autotable', 'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js', array('jspdf'), null, false);

    // Main App Script
    wp_enqueue_script('neonat-audit-app', get_template_directory_uri() . '/app.js', array('react', 'react-dom', 'babel'), '1.0', true);
}
add_action('wp_enqueue_scripts', 'neonat_audit_theme_scripts');

// Change script tag to text/babel for the main app
function neonat_audit_add_babel_type($tag, $handle, $src) {
    if ('neonat-audit-app' === $handle) {
        $tag = '<script type="text/babel" src="' . esc_url($src) . '"></script>';
    }
    return $tag;
}
add_filter('script_loader_tag', 'neonat_audit_add_babel_type', 10, 3);
?>
