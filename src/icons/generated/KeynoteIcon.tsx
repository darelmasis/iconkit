import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KeynoteIconLight as KeynoteIconLightClassic, KeynoteIconRegular as KeynoteIconRegularClassic, KeynoteIconSolid as KeynoteIconSolidClassic, KeynoteIconThin as KeynoteIconThinClassic } from "../static/classic/k.js";
import { KeynoteIconDefault as KeynoteIconDefaultDuotone, KeynoteIconLight as KeynoteIconLightDuotone, KeynoteIconRegular as KeynoteIconRegularDuotone, KeynoteIconThin as KeynoteIconThinDuotone } from "../static/duotone/k.js";
import { KeynoteIconLight as KeynoteIconLightSharp, KeynoteIconRegular as KeynoteIconRegularSharp, KeynoteIconSolid as KeynoteIconSolidSharp, KeynoteIconThin as KeynoteIconThinSharp } from "../static/sharp/k.js";
import { KeynoteIconLight as KeynoteIconLightSharpDuotone, KeynoteIconRegular as KeynoteIconRegularSharpDuotone, KeynoteIconSolid as KeynoteIconSolidSharpDuotone, KeynoteIconThin as KeynoteIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KeynoteIconLightClassic,
    "regular": KeynoteIconRegularClassic,
    "solid": KeynoteIconSolidClassic,
    "thin": KeynoteIconThinClassic,
  },
  "duotone": {
    "default": KeynoteIconDefaultDuotone,
    "light": KeynoteIconLightDuotone,
    "regular": KeynoteIconRegularDuotone,
    "thin": KeynoteIconThinDuotone,
  },
  "sharp": {
    "light": KeynoteIconLightSharp,
    "regular": KeynoteIconRegularSharp,
    "solid": KeynoteIconSolidSharp,
    "thin": KeynoteIconThinSharp,
  },
  "sharp-duotone": {
    "light": KeynoteIconLightSharpDuotone,
    "regular": KeynoteIconRegularSharpDuotone,
    "solid": KeynoteIconSolidSharpDuotone,
    "thin": KeynoteIconThinSharpDuotone,
  },
};

export const KeynoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
