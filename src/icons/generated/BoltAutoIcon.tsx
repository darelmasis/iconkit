import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoltAutoIconLight as BoltAutoIconLightClassic, BoltAutoIconRegular as BoltAutoIconRegularClassic, BoltAutoIconSolid as BoltAutoIconSolidClassic, BoltAutoIconThin as BoltAutoIconThinClassic } from "../static/classic/b.js";
import { BoltAutoIconDefault as BoltAutoIconDefaultDuotone, BoltAutoIconLight as BoltAutoIconLightDuotone, BoltAutoIconRegular as BoltAutoIconRegularDuotone, BoltAutoIconThin as BoltAutoIconThinDuotone } from "../static/duotone/b.js";
import { BoltAutoIconLight as BoltAutoIconLightSharp, BoltAutoIconRegular as BoltAutoIconRegularSharp, BoltAutoIconSolid as BoltAutoIconSolidSharp, BoltAutoIconThin as BoltAutoIconThinSharp } from "../static/sharp/b.js";
import { BoltAutoIconLight as BoltAutoIconLightSharpDuotone, BoltAutoIconRegular as BoltAutoIconRegularSharpDuotone, BoltAutoIconSolid as BoltAutoIconSolidSharpDuotone, BoltAutoIconThin as BoltAutoIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoltAutoIconLightClassic,
    "regular": BoltAutoIconRegularClassic,
    "solid": BoltAutoIconSolidClassic,
    "thin": BoltAutoIconThinClassic,
  },
  "duotone": {
    "default": BoltAutoIconDefaultDuotone,
    "light": BoltAutoIconLightDuotone,
    "regular": BoltAutoIconRegularDuotone,
    "thin": BoltAutoIconThinDuotone,
  },
  "sharp": {
    "light": BoltAutoIconLightSharp,
    "regular": BoltAutoIconRegularSharp,
    "solid": BoltAutoIconSolidSharp,
    "thin": BoltAutoIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoltAutoIconLightSharpDuotone,
    "regular": BoltAutoIconRegularSharpDuotone,
    "solid": BoltAutoIconSolidSharpDuotone,
    "thin": BoltAutoIconThinSharpDuotone,
  },
};

export const BoltAutoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
