import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JetFighterUpIconLight as JetFighterUpIconLightClassic, JetFighterUpIconRegular as JetFighterUpIconRegularClassic, JetFighterUpIconSolid as JetFighterUpIconSolidClassic, JetFighterUpIconThin as JetFighterUpIconThinClassic } from "../static/classic/j.js";
import { JetFighterUpIconDefault as JetFighterUpIconDefaultDuotone, JetFighterUpIconLight as JetFighterUpIconLightDuotone, JetFighterUpIconRegular as JetFighterUpIconRegularDuotone, JetFighterUpIconThin as JetFighterUpIconThinDuotone } from "../static/duotone/j.js";
import { JetFighterUpIconLight as JetFighterUpIconLightSharp, JetFighterUpIconRegular as JetFighterUpIconRegularSharp, JetFighterUpIconSolid as JetFighterUpIconSolidSharp, JetFighterUpIconThin as JetFighterUpIconThinSharp } from "../static/sharp/j.js";
import { JetFighterUpIconLight as JetFighterUpIconLightSharpDuotone, JetFighterUpIconRegular as JetFighterUpIconRegularSharpDuotone, JetFighterUpIconSolid as JetFighterUpIconSolidSharpDuotone, JetFighterUpIconThin as JetFighterUpIconThinSharpDuotone } from "../static/sharp-duotone/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JetFighterUpIconLightClassic,
    "regular": JetFighterUpIconRegularClassic,
    "solid": JetFighterUpIconSolidClassic,
    "thin": JetFighterUpIconThinClassic,
  },
  "duotone": {
    "default": JetFighterUpIconDefaultDuotone,
    "light": JetFighterUpIconLightDuotone,
    "regular": JetFighterUpIconRegularDuotone,
    "thin": JetFighterUpIconThinDuotone,
  },
  "sharp": {
    "light": JetFighterUpIconLightSharp,
    "regular": JetFighterUpIconRegularSharp,
    "solid": JetFighterUpIconSolidSharp,
    "thin": JetFighterUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": JetFighterUpIconLightSharpDuotone,
    "regular": JetFighterUpIconRegularSharpDuotone,
    "solid": JetFighterUpIconSolidSharpDuotone,
    "thin": JetFighterUpIconThinSharpDuotone,
  },
};

export const JetFighterUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
