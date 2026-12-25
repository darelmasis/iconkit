import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { XmarksLinesIconLight as XmarksLinesIconLightClassic, XmarksLinesIconRegular as XmarksLinesIconRegularClassic, XmarksLinesIconSolid as XmarksLinesIconSolidClassic, XmarksLinesIconThin as XmarksLinesIconThinClassic } from "../static/classic/x.js";
import { XmarksLinesIconDefault as XmarksLinesIconDefaultDuotone, XmarksLinesIconLight as XmarksLinesIconLightDuotone, XmarksLinesIconRegular as XmarksLinesIconRegularDuotone, XmarksLinesIconThin as XmarksLinesIconThinDuotone } from "../static/duotone/x.js";
import { XmarksLinesIconLight as XmarksLinesIconLightSharp, XmarksLinesIconRegular as XmarksLinesIconRegularSharp, XmarksLinesIconSolid as XmarksLinesIconSolidSharp, XmarksLinesIconThin as XmarksLinesIconThinSharp } from "../static/sharp/x.js";
import { XmarksLinesIconLight as XmarksLinesIconLightSharpDuotone, XmarksLinesIconRegular as XmarksLinesIconRegularSharpDuotone, XmarksLinesIconSolid as XmarksLinesIconSolidSharpDuotone, XmarksLinesIconThin as XmarksLinesIconThinSharpDuotone } from "../static/sharp-duotone/x.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": XmarksLinesIconLightClassic,
    "regular": XmarksLinesIconRegularClassic,
    "solid": XmarksLinesIconSolidClassic,
    "thin": XmarksLinesIconThinClassic,
  },
  "duotone": {
    "default": XmarksLinesIconDefaultDuotone,
    "light": XmarksLinesIconLightDuotone,
    "regular": XmarksLinesIconRegularDuotone,
    "thin": XmarksLinesIconThinDuotone,
  },
  "sharp": {
    "light": XmarksLinesIconLightSharp,
    "regular": XmarksLinesIconRegularSharp,
    "solid": XmarksLinesIconSolidSharp,
    "thin": XmarksLinesIconThinSharp,
  },
  "sharp-duotone": {
    "light": XmarksLinesIconLightSharpDuotone,
    "regular": XmarksLinesIconRegularSharpDuotone,
    "solid": XmarksLinesIconSolidSharpDuotone,
    "thin": XmarksLinesIconThinSharpDuotone,
  },
};

export const XmarksLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
