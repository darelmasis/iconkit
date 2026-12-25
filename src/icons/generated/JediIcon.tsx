import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JediIconLight as JediIconLightClassic, JediIconRegular as JediIconRegularClassic, JediIconSolid as JediIconSolidClassic, JediIconThin as JediIconThinClassic } from "../static/classic/j.js";
import { JediIconDefault as JediIconDefaultDuotone, JediIconLight as JediIconLightDuotone, JediIconRegular as JediIconRegularDuotone, JediIconThin as JediIconThinDuotone } from "../static/duotone/j.js";
import { JediIconLight as JediIconLightSharp, JediIconRegular as JediIconRegularSharp, JediIconSolid as JediIconSolidSharp, JediIconThin as JediIconThinSharp } from "../static/sharp/j.js";
import { JediIconLight as JediIconLightSharpDuotone, JediIconRegular as JediIconRegularSharpDuotone, JediIconSolid as JediIconSolidSharpDuotone, JediIconThin as JediIconThinSharpDuotone } from "../static/sharp-duotone/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JediIconLightClassic,
    "regular": JediIconRegularClassic,
    "solid": JediIconSolidClassic,
    "thin": JediIconThinClassic,
  },
  "duotone": {
    "default": JediIconDefaultDuotone,
    "light": JediIconLightDuotone,
    "regular": JediIconRegularDuotone,
    "thin": JediIconThinDuotone,
  },
  "sharp": {
    "light": JediIconLightSharp,
    "regular": JediIconRegularSharp,
    "solid": JediIconSolidSharp,
    "thin": JediIconThinSharp,
  },
  "sharp-duotone": {
    "light": JediIconLightSharpDuotone,
    "regular": JediIconRegularSharpDuotone,
    "solid": JediIconSolidSharpDuotone,
    "thin": JediIconThinSharpDuotone,
  },
};

export const JediIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
