import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CornIconLight as CornIconLightClassic, CornIconRegular as CornIconRegularClassic, CornIconSolid as CornIconSolidClassic, CornIconThin as CornIconThinClassic } from "../static/classic/c.js";
import { CornIconDefault as CornIconDefaultDuotone, CornIconLight as CornIconLightDuotone, CornIconRegular as CornIconRegularDuotone, CornIconThin as CornIconThinDuotone } from "../static/duotone/c.js";
import { CornIconLight as CornIconLightSharp, CornIconRegular as CornIconRegularSharp, CornIconSolid as CornIconSolidSharp, CornIconThin as CornIconThinSharp } from "../static/sharp/c.js";
import { CornIconLight as CornIconLightSharpDuotone, CornIconRegular as CornIconRegularSharpDuotone, CornIconSolid as CornIconSolidSharpDuotone, CornIconThin as CornIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CornIconLightClassic,
    "regular": CornIconRegularClassic,
    "solid": CornIconSolidClassic,
    "thin": CornIconThinClassic,
  },
  "duotone": {
    "default": CornIconDefaultDuotone,
    "light": CornIconLightDuotone,
    "regular": CornIconRegularDuotone,
    "thin": CornIconThinDuotone,
  },
  "sharp": {
    "light": CornIconLightSharp,
    "regular": CornIconRegularSharp,
    "solid": CornIconSolidSharp,
    "thin": CornIconThinSharp,
  },
  "sharp-duotone": {
    "light": CornIconLightSharpDuotone,
    "regular": CornIconRegularSharpDuotone,
    "solid": CornIconSolidSharpDuotone,
    "thin": CornIconThinSharpDuotone,
  },
};

export const CornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
