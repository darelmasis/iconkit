import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TallyIconLight as TallyIconLightClassic, TallyIconRegular as TallyIconRegularClassic, TallyIconSolid as TallyIconSolidClassic, TallyIconThin as TallyIconThinClassic } from "../static/classic/t.js";
import { TallyIconDefault as TallyIconDefaultDuotone, TallyIconLight as TallyIconLightDuotone, TallyIconRegular as TallyIconRegularDuotone, TallyIconThin as TallyIconThinDuotone } from "../static/duotone/t.js";
import { TallyIconLight as TallyIconLightSharp, TallyIconRegular as TallyIconRegularSharp, TallyIconSolid as TallyIconSolidSharp, TallyIconThin as TallyIconThinSharp } from "../static/sharp/t.js";
import { TallyIconLight as TallyIconLightSharpDuotone, TallyIconRegular as TallyIconRegularSharpDuotone, TallyIconSolid as TallyIconSolidSharpDuotone, TallyIconThin as TallyIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TallyIconLightClassic,
    "regular": TallyIconRegularClassic,
    "solid": TallyIconSolidClassic,
    "thin": TallyIconThinClassic,
  },
  "duotone": {
    "default": TallyIconDefaultDuotone,
    "light": TallyIconLightDuotone,
    "regular": TallyIconRegularDuotone,
    "thin": TallyIconThinDuotone,
  },
  "sharp": {
    "light": TallyIconLightSharp,
    "regular": TallyIconRegularSharp,
    "solid": TallyIconSolidSharp,
    "thin": TallyIconThinSharp,
  },
  "sharp-duotone": {
    "light": TallyIconLightSharpDuotone,
    "regular": TallyIconRegularSharpDuotone,
    "solid": TallyIconSolidSharpDuotone,
    "thin": TallyIconThinSharpDuotone,
  },
};

export const TallyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
