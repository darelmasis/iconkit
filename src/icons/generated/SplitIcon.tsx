import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SplitIconLight as SplitIconLightClassic, SplitIconRegular as SplitIconRegularClassic, SplitIconSolid as SplitIconSolidClassic, SplitIconThin as SplitIconThinClassic } from "../static/classic/s.js";
import { SplitIconDefault as SplitIconDefaultDuotone, SplitIconLight as SplitIconLightDuotone, SplitIconRegular as SplitIconRegularDuotone, SplitIconThin as SplitIconThinDuotone } from "../static/duotone/s.js";
import { SplitIconLight as SplitIconLightSharp, SplitIconRegular as SplitIconRegularSharp, SplitIconSolid as SplitIconSolidSharp, SplitIconThin as SplitIconThinSharp } from "../static/sharp/s.js";
import { SplitIconLight as SplitIconLightSharpDuotone, SplitIconRegular as SplitIconRegularSharpDuotone, SplitIconSolid as SplitIconSolidSharpDuotone, SplitIconThin as SplitIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SplitIconLightClassic,
    "regular": SplitIconRegularClassic,
    "solid": SplitIconSolidClassic,
    "thin": SplitIconThinClassic,
  },
  "duotone": {
    "default": SplitIconDefaultDuotone,
    "light": SplitIconLightDuotone,
    "regular": SplitIconRegularDuotone,
    "thin": SplitIconThinDuotone,
  },
  "sharp": {
    "light": SplitIconLightSharp,
    "regular": SplitIconRegularSharp,
    "solid": SplitIconSolidSharp,
    "thin": SplitIconThinSharp,
  },
  "sharp-duotone": {
    "light": SplitIconLightSharpDuotone,
    "regular": SplitIconRegularSharpDuotone,
    "solid": SplitIconSolidSharpDuotone,
    "thin": SplitIconThinSharpDuotone,
  },
};

export const SplitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
