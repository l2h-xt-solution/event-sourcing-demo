import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddColumnOldDataForUserActivitiesTable1759141380503
  implements MigrationInterface
{
  name = 'AddColumnOldDataForUserActivitiesTable1759141380503';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`user_activities\` ADD \`old_data\` json NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`user_activities\` DROP COLUMN \`old_data\``,
    );
  }
}
