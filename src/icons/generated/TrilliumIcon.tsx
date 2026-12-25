import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrilliumIconLight as TrilliumIconLightClassic, TrilliumIconRegular as TrilliumIconRegularClassic, TrilliumIconSolid as TrilliumIconSolidClassic, TrilliumIconThin as TrilliumIconThinClassic } from "../static/classic/t.js";
import { TrilliumIconDefault as TrilliumIconDefaultDuotone, TrilliumIconLight as TrilliumIconLightDuotone, TrilliumIconRegular as TrilliumIconRegularDuotone, TrilliumIconThin as TrilliumIconThinDuotone } from "../static/duotone/t.js";
import { TrilliumIconLight as TrilliumIconLightSharp, TrilliumIconRegular as TrilliumIconRegularSharp, TrilliumIconSolid as TrilliumIconSolidSharp, TrilliumIconThin as TrilliumIconThinSharp } from "../static/sharp/t.js";
import { TrilliumIconLight as TrilliumIconLightSharpDuotone, TrilliumIconRegular as TrilliumIconRegularSharpDuotone, TrilliumIconSolid as TrilliumIconSolidSharpDuotone, TrilliumIconThin as TrilliumIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrilliumIconLightClassic,
    "regular": TrilliumIconRegularClassic,
    "solid": TrilliumIconSolidClassic,
    "thin": TrilliumIconThinClassic,
  },
  "duotone": {
    "default": TrilliumIconDefaultDuotone,
    "light": TrilliumIconLightDuotone,
    "regular": TrilliumIconRegularDuotone,
    "thin": TrilliumIconThinDuotone,
  },
  "sharp": {
    "light": TrilliumIconLightSharp,
    "regular": TrilliumIconRegularSharp,
    "solid": TrilliumIconSolidSharp,
    "thin": TrilliumIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrilliumIconLightSharpDuotone,
    "regular": TrilliumIconRegularSharpDuotone,
    "solid": TrilliumIconSolidSharpDuotone,
    "thin": TrilliumIconThinSharpDuotone,
  },
};

export const TrilliumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
