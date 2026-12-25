import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CanoePersonIconLight as CanoePersonIconLightClassic, CanoePersonIconRegular as CanoePersonIconRegularClassic, CanoePersonIconSolid as CanoePersonIconSolidClassic, CanoePersonIconThin as CanoePersonIconThinClassic } from "../static/classic/c.js";
import { CanoePersonIconDefault as CanoePersonIconDefaultDuotone, CanoePersonIconLight as CanoePersonIconLightDuotone, CanoePersonIconRegular as CanoePersonIconRegularDuotone, CanoePersonIconThin as CanoePersonIconThinDuotone } from "../static/duotone/c.js";
import { CanoePersonIconLight as CanoePersonIconLightSharp, CanoePersonIconRegular as CanoePersonIconRegularSharp, CanoePersonIconSolid as CanoePersonIconSolidSharp, CanoePersonIconThin as CanoePersonIconThinSharp } from "../static/sharp/c.js";
import { CanoePersonIconLight as CanoePersonIconLightSharpDuotone, CanoePersonIconRegular as CanoePersonIconRegularSharpDuotone, CanoePersonIconSolid as CanoePersonIconSolidSharpDuotone, CanoePersonIconThin as CanoePersonIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CanoePersonIconLightClassic,
    "regular": CanoePersonIconRegularClassic,
    "solid": CanoePersonIconSolidClassic,
    "thin": CanoePersonIconThinClassic,
  },
  "duotone": {
    "default": CanoePersonIconDefaultDuotone,
    "light": CanoePersonIconLightDuotone,
    "regular": CanoePersonIconRegularDuotone,
    "thin": CanoePersonIconThinDuotone,
  },
  "sharp": {
    "light": CanoePersonIconLightSharp,
    "regular": CanoePersonIconRegularSharp,
    "solid": CanoePersonIconSolidSharp,
    "thin": CanoePersonIconThinSharp,
  },
  "sharp-duotone": {
    "light": CanoePersonIconLightSharpDuotone,
    "regular": CanoePersonIconRegularSharpDuotone,
    "solid": CanoePersonIconSolidSharpDuotone,
    "thin": CanoePersonIconThinSharpDuotone,
  },
};

export const CanoePersonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
